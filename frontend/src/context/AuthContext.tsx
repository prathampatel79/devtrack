
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { API_URL } from '../config';

type User = {
    userId: number;
    username: string;
    email: string;
};

type AuthContextType = {
    user: User | null;
    loading: boolean;
    refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    async function refreshUser() {
        try {
            const response = await fetch(`${API_URL}/api/auth/profile`, {
                credentials: 'include'
            });

            if (!response.ok) {
                setUser(null);
                return;
            }

            const data = await response.json();

            setUser({
                userId: data.userId,
                username: data.username,
                email: data.email
            });

        } catch {
            setUser(null);
        }
    }

    useEffect(() => {
        async function checkAuth() {
            await refreshUser();
            setLoading(false);
        }

        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}
