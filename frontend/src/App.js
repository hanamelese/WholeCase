// import React, { useState, useEffect } from 'react';
// import api from './api';
// import Signup from './components/Auth/Signup';
// import Login from './components/Auth/Login';
// import MultiStepForm from './components/Application/MultiStepForm';
// import UserDashboard from './components/UserDashboard';
// import AdminDashboard from './components/AdminDashboard';

// function App() {
//     const [token, setToken] = useState(localStorage.getItem('token'));
//     const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
//     const [view, setView] = useState('login'); // login | signup | form | dashboard | admin

//     useEffect(() => {
//         if (user && user.role === 'admin') setView('admin');
//         else if (token) setView('dashboard');
//     }, [token, user]);

//     const onLogin = (t, user) => {
//         localStorage.setItem('token', t);
//         localStorage.setItem('user', JSON.stringify(user));
//         setToken(t);
//         setUser(user);
//     };

//     const onLogout = () => {
//         localStorage.removeItem('token');
//         localStorage.removeItem('user');
//         setToken(null);
//         setUser(null);
//         setView('login');
//     };

//     return (
//         <div className="min-h-screen bg-slate-50 p-6">
//             <div className="max-w-4xl mx-auto bg-white shadow-md p-6 rounded">
//                 <header className="flex justify-between items-center mb-6">
//                     <h1 className="text-xl font-semibold">WholeCase — Application</h1>
//                     <nav>
//                         {!token && (
//                             <>
//                                 <button onClick={() => setView('login')} className="mr-2">Login</button>
//                                 <button onClick={() => setView('signup')}>Signup</button>
//                             </>
//                         )}
//                         {token && <button onClick={onLogout}>Logout</button>}
//                     </nav>
//                 </header>

//                 <main>
//                     {!token && view === 'login' && <Login onLogin={onLogin} onSwitch={() => setView('signup')} />}
//                     {!token && view === 'signup' && <Signup onSigned={() => setView('login')} />}
//                     {token && user && user.role !== 'admin' && (
//                         <>
//                             <UserDashboard token={token} onEdit={() => setView('form')} />
//                             {view === 'form' && <MultiStepForm token={token} onDone={() => setView('dashboard')} />}
//                         </>
//                     )}
//                     {token && user && user.role === 'admin' && <AdminDashboard token={token} />}
//                 </main>
//             </div>
//         </div>
//     );
// }

// export default App;






import React, { useState, useEffect } from 'react';
import api from './api';
import Signup from './components/Auth/Signup';
import Login from './components/Auth/Login';
import MultiStepForm from './components/Application/MultiStepForm';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';

function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
    const [view, setView] = useState('login'); // login | signup | form | dashboard | admin

    useEffect(() => {
        if (user && user.role === 'admin') setView('admin');
        else if (token) setView('dashboard');
    }, [token, user]);

    const onLogin = (t, user) => {
        localStorage.setItem('token', t);
        localStorage.setItem('user', JSON.stringify(user));
        setToken(t);
        setUser(user);
    };

    const onLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
        setView('login');
    };

    return (
        <div className="min-h-screen bg-slate-100 py-10">
            <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-[#D4AF37]">WholeCase — Application</h1>
                    <nav className="space-x-3">
                        {!token && (
                            <>
                                <button
                                    onClick={() => setView('login')}
                                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => setView('signup')}
                                    className="px-4 py-2 rounded-lg bg-[#D4AF37] text-white hover:bg-[#bea032] transition"
                                >
                                    Signup
                                </button>
                            </>
                        )}
                        {token && (
                            <button
                                onClick={onLogout}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
                            >
                                Logout
                            </button>
                        )}
                    </nav>
                </header>

                <main>
                    {!token && view === 'login' && (
                        <div className="bg-gray-50 p-6 rounded-xl shadow-inner">
                            <Login onLogin={onLogin} onSwitch={() => setView('signup')} />
                        </div>
                    )}
                    {/* Signup View */}
                    {!token && view === 'signup' && (
                        <div className="bg-gray-50 p-6 rounded-xl shadow-inner">
                            <Signup onSigned={onLogin} />
                        </div>
                    )}

                    {token && user && user.role !== 'admin' && (
                        <div className="space-y-6">
                            <UserDashboard token={token} onEdit={() => setView('form')} />
                            {view === 'form' && (
                                <MultiStepForm
                                    token={token}
                                    onDone={() => setView('dashboard')}
                                />
                            )}
                        </div>
                    )}
                    {token && user && user.role === 'admin' && (
                        <AdminDashboard token={token} />
                    )}
                </main>
            </div>
        </div>
    );
}

export default App;
