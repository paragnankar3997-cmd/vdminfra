import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { isFirebaseConfigured } from '../../config/firebase';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resetSent, setResetSent] = useState(false);
    const { login, resetPassword } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFirebaseConfigured) {
            setError('Firebase is not configured. Please add your Firebase credentials to the .env file.');
            return;
        }
        setError('');
        setLoading(true);

        try {
            await login(email, password);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(
                err.code === 'auth/invalid-credential'
                    ? 'Invalid email or password'
                    : err.code === 'auth/too-many-requests'
                        ? 'Too many attempts. Please try again later.'
                        : 'Failed to login. Please try again.'
            );
        }
        setLoading(false);
    };

    const handleResetPassword = async () => {
        if (!email) {
            setError('Enter your email address first');
            return;
        }
        try {
            await resetPassword(email);
            setResetSent(true);
            setError('');
        } catch {
            setError('Failed to send reset email');
        }
    };

    return (
        <div className="admin-login">
            <div className="login-card">
                <div className="login-header">
                    <h1>Admin Panel</h1>
                    <p>VDM Infra Pune</p>
                </div>

                {!isFirebaseConfigured && (
                    <div className="login-error" style={{ borderLeftColor: '#faa947', background: '#fff8f0', color: '#b37100' }}>
                        ⚠️ Firebase not configured. Create a <code>.env</code> file with your Firebase credentials. See <code>.env.example</code> for reference.
                    </div>
                )}

                {error && <div className="login-error">{error}</div>}
                {resetSent && (
                    <div className="login-success">Password reset email sent!</div>
                )}

                <form onSubmit={handleSubmit} className="login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@vdminfra.com"
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <button
                    className="forgot-password-btn"
                    onClick={handleResetPassword}
                    type="button"
                >
                    Forgot Password?
                </button>
            </div>
        </div>
    );
};

export default Login;
