// src/components/Auth/AuthCard.jsx
import React, { useState } from 'react';
import Signup from './Signup';
import Login from './Login';

export default function AuthCard({ onSigned }) {
    const [isLogin, setIsLogin] = useState(false);

    return (
        <div className="bg-white p-8 rounded-xl shadow-xl border border-yellow-400/20">

            {isLogin ? (
                <Login
                    onLogin={onSigned}
                    onSwitch={() => setIsLogin(false)}
                />
            ) : (
                <Signup
                    onSigned={onSigned}
                    switchToLogin={() => setIsLogin(true)}
                />
            )}
        </div>
    );
}
