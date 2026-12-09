
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginModal({ onClose }) {
    const { setUser } = useAuth();

    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim() || !password.trim()) {
            return;
        }

        if (isSignup && !name.trim()) {
            return;
        }

        setUser({
            name: isSignup ? name.trim() : email.split('@')[0],
            email: email.trim()
        });

        onClose();
    };

    return (
        <div className="auth-overlay">
            <div className="auth-modal">
                <button
                    type="button"
                    className="auth-close"
                    onClick={onClose}
                >
                    ×
                </button>

                <h2>{isSignup ? 'Create Account' : 'Welcome Back'}</h2>
                <p>
                    {isSignup
                        ? 'Join your community on CivicSense.'
                        : 'Log in to manage your civic reports.'}
                </p>

                <form onSubmit={handleSubmit}>
                    {isSignup && (
                        <input
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="auth-submit">
                        {isSignup ? 'Sign Up' : 'Log In'}
                    </button>
                </form>

                <p className="auth-switch">
                    {isSignup
                        ? 'Already have an account?'
                        : "Don't have an account?"}

                    <button
                        type="button"
                        onClick={() => setIsSignup(value => !value)}
                    >
                        {isSignup ? 'Log In' : 'Sign Up'}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default LoginModal;
