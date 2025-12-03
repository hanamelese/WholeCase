// import React, { useState } from 'react';
// import api from '../../api';

// export default function Signup({ onSigned }) {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [msg, setMsg] = useState('');

//     async function submit(e) {
//         e.preventDefault();
//         try {
//             // 1️⃣ Signup
//             await api.request('/auth/signup', 'POST', { email, password });

//             // 2️⃣ Auto-login
//             const res = await api.request('/auth/login', 'POST', { email, password });

//             // 3️⃣ Call onSigned with token & user to update App state
//             onSigned && onSigned(res.token, res.user);
//         } catch (err) {
//             setMsg(err.error || 'Error');
//         }
//     }

//     return (
//         <form onSubmit={submit} className="space-y-3">
//             <h2 className="text-lg font-medium">Sign up</h2>
//             <input className="w-full p-2 border" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
//             <input type="password" className="w-full p-2 border" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
//             <button className="px-4 py-2 bg-blue-600 text-white rounded">Signup</button>
//             <p>{msg}</p>
//         </form>
//     );
// }




import React, { useState } from 'react';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai';
import api from '../../api';

export default function Signup({ onSigned }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [msg, setMsg] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    async function submit(e) {
        e.preventDefault();

        // password match validation
        if (password !== confirm) {
            setMsg("Passwords do not match");
            return;
        }

        try {
            // Signup request, backend returns token & user
            const res = await api.request('/auth/signup', 'POST', { email, password });

            // Call onSigned to update App state (token & user)
            if (onSigned) onSigned(res.token, res.user);

            // Reset form and message
            setEmail('');
            setPassword('');
            setConfirm('');
            setMsg('');
        } catch (err) {
            setMsg(err.error || 'Error');
        }
    }

    return (
        <div className="max-w-sm mx-auto bg-white p-6 rounded-xl shadow-md">
            <form onSubmit={submit} className="space-y-4">
                <h2 className="text-xl font-semibold text-center text-[#D4AF37]">Create Account</h2>

                {/* Email */}
                <input
                    type="email"
                    className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />

                {/* Password */}
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition pr-10"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <div
                        className="absolute right-3 top-3 cursor-pointer text-gray-600"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                    </div>
                </div>

                {/* Confirm Password */}
                <div className="relative">
                    <input
                        type={showConfirm ? "text" : "password"}
                        className="w-full p-3 rounded-lg bg-gray-100 focus:bg-white outline-none focus:ring-2 focus:ring-[#D4AF37] transition pr-10"
                        placeholder="Confirm Password"
                        value={confirm}
                        onChange={e => setConfirm(e.target.value)}
                    />
                    <div
                        className="absolute right-3 top-3 cursor-pointer text-gray-600"
                        onClick={() => setShowConfirm(!showConfirm)}
                    >
                        {showConfirm ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full py-3 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#c29c30] transition"
                >
                    Sign Up
                </button>

                {msg && (
                    <p className="text-center text-red-500">{msg}</p>
                )}
            </form>
        </div>
    );
}
