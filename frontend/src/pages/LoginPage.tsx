
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { API_URL } from '../config';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const { refreshUser } = useAuth();

    const navigate = useNavigate();

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                await refreshUser();
                navigate('/dashboard');
            } else {
                setMessage(data.message);
            }

        } catch {
            setMessage("Unable to connect to server");
        }
    }

    return (
        <div>
            <h1>DevTrack</h1>
            <p>Your personal learning and project management platform.</p>

            <form onSubmit={handleLogin}>
                <h2>Log in</h2>

                <label>
                    Enter Username
                    <input
                        type="text"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                </label><br></br>

                <label>
                    Enter Password
                    <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                </label><br></br>

                <button type="submit">Login</button>

                <p>{message}</p>
            </form>
        </div>
    );
}

export default LoginPage;
