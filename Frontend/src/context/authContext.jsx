import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            if (token) {
                try {
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                    const res = await axios.get('http://localhost:5000/api/auth/me');
                    if (res.data.success) {
                        setUser(res.data.data);
                    } else {
                        logout();
                    }
                } catch (err) {
                    console.error('Auth verification failed:', err);
                    if (err.response && err.response.status === 401) {
                        logout();
                    }
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, [token]);

    const login = async (identifier, password) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', {
                identifier,
                passcode: password
            });

            if (res.data.success) {
                const { token, user } = res.data;
                localStorage.setItem('token', token);
                setToken(token);
                setUser(user);
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                return { success: true, role: user.role, roles: user.roles || [user.role] };
            }
        } catch (err) {
            return {
                success: false,
                message: err.response?.data?.message || 'Login failed'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        delete axios.defaults.headers.common['Authorization'];
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
