
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function LoginModal({ onClose }) {
    const { login, register } = useAuth();

    const [isSignup, setIsSignup] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (isSignup && password.length < 8) {
            setError('Password must be at least 8 characters.');
            return;
        }

        try {
            setLoading(true);

            if (isSignup) {
                await register({
                    name: name.trim(),
                    email: email.trim(),
                    password,
                });
            } else {
                await login({
                    email: email.trim(),
                    password,
                });
            }

            onClose();
        } catch (err) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-overlay">
            <div className="auth-modal">
                <button
                    type="button"
                    className="auth-close"
                    onClick={onClose}
                    disabled={loading}
                >
                    ×
                </button>

                <h2>
                    {isSignup ? 'Create Account' : 'Welcome Back'}
                </h2>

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
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password (minimum 8 characters)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />

                    {error && (
                        <p role="alert" className="auth-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={loading}
                    >
                        {loading
                            ? 'Please wait...'
                            : isSignup
                                ? 'Sign Up'
                                : 'Log In'}
                    </button>
                </form>

                <p className="auth-switch">
                    {isSignup
                        ? 'Already have an account?'
                        : "Don't have an account?"}

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                            setIsSignup((value) => !value);
                            setError('');
                        }}
                    >
                        {isSignup ? 'Log In' : 'Sign Up'}
                    </button>
                </p>
            </div>
        </div>
    );
}

export default LoginModal;
