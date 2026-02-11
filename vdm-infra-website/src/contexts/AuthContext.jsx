import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';
import { isFirebaseConfigured } from '../config/firebase';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!isFirebaseConfigured || !auth) {
            setLoading(false);
            return;
        }

        // Dynamic import to avoid issues when Firebase is not configured
        import('firebase/auth').then(({ onAuthStateChanged }) => {
            const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            });
            return () => unsubscribe();
        }).catch(() => {
            setLoading(false);
        });
    }, []);

    const login = async (email, password) => {
        if (!isFirebaseConfigured || !auth) {
            throw new Error('Firebase is not configured');
        }
        const { signInWithEmailAndPassword } = await import('firebase/auth');
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = async () => {
        if (!auth) return;
        const { signOut } = await import('firebase/auth');
        return signOut(auth);
    };

    const resetPassword = async (email) => {
        if (!auth) throw new Error('Firebase is not configured');
        const { sendPasswordResetEmail } = await import('firebase/auth');
        return sendPasswordResetEmail(auth, email);
    };

    const value = {
        user,
        loading,
        login,
        logout,
        resetPassword,
        isConfigured: isFirebaseConfigured,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
