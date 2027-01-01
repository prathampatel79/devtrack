import { useState } from 'react';
import { API_URL } from '../config';


function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const response = await fetch(`${API_URL}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    email,
                    password
                })
            });

            const data = await response.json();
            setMessage(data.message);

        } catch {
            setMessage("Unable to connect to server");
        }
    }

    return (
        <div>
            <h1>DevTrack</h1>
            <p>Your personal learning and project management platform.</p>

            <form onSubmit={handleRegister}>
                <h2>Create an account</h2>

                <label>
                    Enter Username
                    <input
                        type="text"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                    />
                </label><br></br>

                <label>
                    Enter Email
                    <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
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

                <button type="submit">Register</button>

                <p>{message}</p>
            </form>
        </div>
    );
}

export default RegisterPage;
