// import React, { useState } from 'react';
// import api from '../../api';

// export default function Login({ onLogin, onSwitch }) {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [msg, setMsg] = useState('');
//     async function submit(e) {
//         e.preventDefault();
//         try {
//             const res = await api.request('/auth/login', 'POST', { email, password });
//             onLogin(res.token, res.user);
//         } catch (err) {
//             setMsg(err.error || 'Login failed');
//         }
//     }
//     return (
//         <form onSubmit={submit} className="space-y-3">
//             <h2 className="text-lg font-medium">Login</h2>
//             <input className="w-full p-2 border" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
//             <input type="password" className="w-full p-2 border" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
//             <button className="px-4 py-2 bg-green-600 text-white rounded">Login</button>
//             <p className="text-sm"><button type="button" onClick={onSwitch}>or Signup</button></p>
//             <p>{msg}</p>
//         </form>
//     );
// }





import React, { useState } from 'react';
import api from '../../api';

export default function Login({ onLogin, onSwitch }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');

    async function submit(e) {
        e.preventDefault();
        try {
            const res = await api.request('/auth/login', 'POST', { email, password });
            onLogin(res.token, res.user);
        } catch (err) {
            setMsg(err.error || 'Login failed');
        }
    }

    return (
        <div className="max-w-sm mx-auto bg-white p-6 rounded-xl shadow-md">
            <form onSubmit={submit} className="space-y-4">
                <h2 className="text-xl font-semibold text-center text-[#D4AF37]">
                    Login
                </h2>

                <input
                    className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none 
                    focus:ring-2 focus:ring-[#D4AF37] transition"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none 
                    focus:ring-2 focus:ring-[#D4AF37] transition"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                <button
                    className="w-full py-3 bg-[#D4AF37] text-white rounded-lg 
                    font-medium hover:bg-[#c29c30] transition"
                >
                    Login
                </button>

                <p className="text-center text-sm text-gray-600">
                    <button
                        type="button"
                        onClick={onSwitch}
                        className="text-[#D4AF37] font-medium hover:underline"
                    >
                        or Create Account
                    </button>
                </p>

                {msg && (
                    <p className="text-center text-red-500 text-sm">{msg}</p>
                )}
            </form>
        </div>
    );
}
