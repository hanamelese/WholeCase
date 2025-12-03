// import React, { useEffect, useState } from 'react';
// import api from '../api';

// export default function AdminDashboard({ token }) {
//     const [users, setUsers] = useState([]);
//     const [selected, setSelected] = useState(null);

//     useEffect(() => {
//         (async () => {
//             try {
//                 const r = await api.request('/admin/users', 'GET', null, token);
//                 setUsers(r.users);
//             } catch (e) { console.error(e) }
//         })();
//     }, [token]);

//     async function viewApp(userId) {
//         try {
//             const r = await api.request(`/admin/application/${userId}`, 'GET', null, token);
//             setSelected({ userId, ...r });
//         } catch (e) { console.error(e) }
//     }

//     async function setStatus(userId, status) {
//         try {
//             await api.request(`/admin/application/${userId}/status`, 'POST', { status }, token);
//             alert('Status set');
//             // reload users
//             const r = await api.request('/admin/users', 'GET', null, token);
//             setUsers(r.users);
//         } catch (e) { console.error(e) }
//     }

//     return (
//         <div>
//             <h2 className="font-semibold">Admin — users</h2>
//             <div className="grid grid-cols-3 gap-2">
//                 <div>
//                     {users.map(u => (
//                         <div key={u.id} className="p-2 border">
//                             <div>{u.email}</div>
//                             <div>Progress: {u.progress || 0}%</div>
//                             <div>Status: {u.status}</div>
//                             <button className="mr-2" onClick={() => viewApp(u.id)}>View</button>
//                         </div>
//                     ))}
//                 </div>
//                 <div className="col-span-2">
//                     {selected ? (
//                         <div className="p-3 border">
//                             <h3>Application for user {selected.application?.user_id}</h3>
//                             <pre className="whitespace-pre-wrap">{JSON.stringify(selected.application, null, 2)}</pre>
//                             <h4>Uploads</h4>
//                             {selected.uploads?.map(up => (
//                                 <div key={up.id}>
//                                     <a href={`http://localhost:4000${up.url}`} target="_blank" rel="noreferrer">{up.original_name}</a>
//                                 </div>
//                             ))}
//                             <div className="mt-2">
//                                 <button className="mr-2" onClick={() => setStatus(selected.userId, 'approved')}>Approve</button>
//                                 <button className="mr-2" onClick={() => setStatus(selected.userId, 'rejected')}>Reject</button>
//                             </div>
//                         </div>
//                     ) : <div>Select a user</div>}
//                 </div>
//             </div>
//         </div>
//     );
// }







// import React, { useEffect, useState } from 'react';
// import api from '../api';

// export default function AdminDashboard({ token }) {
//     const [users, setUsers] = useState([]);
//     const [selected, setSelected] = useState(null);

//     useEffect(() => {
//         (async () => {
//             try {
//                 const r = await api.request('/admin/users', 'GET', null, token);
//                 setUsers(r.users);
//             } catch (e) { console.error(e); }
//         })();
//     }, [token]);

//     async function viewApp(userId) {
//         try {
//             const r = await api.request(`/admin/application/${userId}`, 'GET', null, token);
//             setSelected({ userId, ...r });
//         } catch (e) { console.error(e); }
//     }

//     async function setStatus(userId, status) {
//         try {
//             await api.request(`/admin/application/${userId}/status`, 'POST', { status }, token);
//             alert('Status updated successfully.');

//             const r = await api.request('/admin/users', 'GET', null, token);
//             setUsers(r.users);
//         } catch (e) { console.error(e); }
//     }

//     return (
//         <div className="p-6">
//             <h2 className="text-2xl font-bold text-[#D4AF37] mb-6">
//                 Admin Dashboard
//             </h2>

//             <div className="grid grid-cols-3 gap-6">
//                 {/* Left: Users List */}
//                 <div className="bg-white p-4 rounded-xl shadow border border-gray-200">
//                     <h3 className="text-lg font-semibold mb-4 text-gray-700">
//                         Users
//                     </h3>

//                     <div className="space-y-3">
//                         {users.map(u => (
//                             <div
//                                 key={u.id}
//                                 className="p-3 rounded-lg border border-gray-200 hover:shadow-md transition bg-gray-50"
//                             >
//                                 <div className="font-medium text-gray-800">{u.email}</div>
//                                 <div className="text-sm text-gray-600">
//                                     Progress: <span className="font-semibold">{u.progress || 0}%</span>
//                                 </div>
//                                 <div className="text-sm text-gray-600">
//                                     Status:{" "}
//                                     <span className={`font-semibold 
//                                         ${u.status === 'approved' ? 'text-green-600' :
//                                             u.status === 'rejected' ? 'text-red-600' :
//                                                 'text-gray-700'}`}>
//                                         {u.status}
//                                     </span>
//                                 </div>

//                                 <button
//                                     onClick={() => viewApp(u.id)}
//                                     className="mt-2 px-3 py-1 text-sm rounded bg-[#D4AF37] text-white hover:bg-[#bea032] transition"
//                                 >
//                                     View Application
//                                 </button>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 {/* Right: Application Details */}
//                 <div className="col-span-2 bg-white p-5 rounded-xl shadow border border-gray-200">
//                     {selected ? (
//                         <>
//                             <h3 className="text-xl font-semibold text-gray-700 mb-4">
//                                 Application Details
//                             </h3>

//                             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
//                                 <pre className="text-sm text-gray-800 whitespace-pre-wrap">
//                                     {JSON.stringify(selected.application, null, 2)}
//                                 </pre>
//                             </div>

//                             <h4 className="text-lg font-semibold text-gray-700 mb-2">
//                                 Uploaded Documents
//                             </h4>

//                             <div className="space-y-2 mb-4">
//                                 {selected.uploads?.map(up => (
//                                     <div key={up.id}>
//                                         <a
//                                             href={`http://localhost:4000${up.url}`}
//                                             target="_blank"
//                                             rel="noreferrer"
//                                             className="text-blue-700 underline hover:text-blue-900"
//                                         >
//                                             {up.original_name}
//                                         </a>
//                                     </div>
//                                 ))}
//                             </div>

//                             <div className="flex gap-3">
//                                 <button
//                                     onClick={() => setStatus(selected.userId, 'approved')}
//                                     className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//                                 >
//                                     Approve
//                                 </button>

//                                 <button
//                                     onClick={() => setStatus(selected.userId, 'rejected')}
//                                     className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
//                                 >
//                                     Reject
//                                 </button>
//                             </div>
//                         </>
//                     ) : (
//                         <div className="text-gray-500 text-center py-10">
//                             Select a user to view their application
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }



import React, { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard({ token }) {
    const [users, setUsers] = useState([]);
    const [selected, setSelected] = useState(null);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState('all');

    useEffect(() => {
        (async () => {
            try {
                const r = await api.request('/admin/users', 'GET', null, token);
                setUsers(r.users);
            } catch (e) {
                console.error(e);
            }
        })();
    }, [token]);

    async function viewApp(userId) {
        try {
            const r = await api.request(`/admin/application/${userId}`, 'GET', null, token);
            setSelected({ userId, ...r });
        } catch (e) {
            console.error(e);
        }
    }

    async function setStatus(userId, status) {
        try {
            await api.request(`/admin/application/${userId}/status`, 'POST', { status }, token);
            alert('Status updated successfully.');

            const r = await api.request('/admin/users', 'GET', null, token);
            setUsers(r.users);
        } catch (e) {
            console.error(e);
        }
    }

    const formatValue = (value) => {
        if (value === null || value === undefined) return '-';
        if (typeof value === 'object') return Object.values(value).join(' ');
        return value;
    };

    const filteredUsers = users
        .filter(u => u.email.toLowerCase().includes(search.toLowerCase()))
        .filter(u => sortStatus === 'all' ? true : u.status === sortStatus);

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-6">Admin Dashboard</h2>

            <div className="grid grid-cols-3 gap-6">
                {/* Left: Users List */}
                <div className="bg-white p-4 rounded-xl shadow border border-gray-200 flex flex-col">
                    <h3 className="text-lg font-semibold mb-4 text-gray-700">Users</h3>

                    {/* Search & Sort */}
                    <input
                        type="text"
                        placeholder="Search by email..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="mb-2 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />

                    <select
                        value={sortStatus}
                        onChange={e => setSortStatus(e.target.value)}
                        className="mb-4 p-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    >
                        <option value="all">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    <div className="overflow-y-auto flex-1 space-y-3 max-h-[70vh]">
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map(u => (
                                <div
                                    key={u.id}
                                    className="p-3 rounded-lg border border-gray-200 hover:shadow-md transition bg-gray-50 cursor-pointer"
                                    onClick={() => viewApp(u.id)}
                                >
                                    <div className="font-medium text-gray-800">{u.email}</div>
                                    <div className="text-sm text-gray-600">
                                        Progress: <span className="font-semibold">{u.progress || 0}%</span>
                                    </div>
                                    <div className="text-sm text-gray-600">
                                        Status:{' '}
                                        <span className={`font-semibold 
                                            ${u.status === 'approved' ? 'text-green-600' :
                                                u.status === 'rejected' ? 'text-red-600' :
                                                    'text-gray-700'}`}>
                                            {u.status || 'pending'}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-gray-500 text-center mt-4">No users found.</div>
                        )}
                    </div>
                </div>

                {/* Right: Application Details Table */}
                <div className="col-span-2 bg-white p-5 rounded-xl shadow border border-gray-200">
                    {selected ? (
                        <>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">
                                Application Details
                            </h3>

                            <div className="overflow-x-auto">
                                <table className="w-full table-auto border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="px-4 py-2 border text-left text-gray-600">Field</th>
                                            <th className="px-4 py-2 border text-left text-gray-800">Value</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selected.application &&
                                            Object.entries(selected.application).map(([key, value]) => (
                                                <tr key={key} className="hover:bg-gray-50 transition">
                                                    <td className="px-4 py-2 border capitalize">{key.replace(/_/g, ' ')}</td>
                                                    <td className="px-4 py-2 border">{formatValue(value)}</td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            </div>

                            <h4 className="text-lg font-semibold text-gray-700 my-4">
                                Uploaded Documents
                            </h4>

                            <div className="space-y-2 mb-4">
                                {selected.uploads?.map(up => (
                                    <div key={up.id}>
                                        <a
                                            href={`http://localhost:4000${up.url}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-700 underline hover:text-blue-900"
                                        >
                                            {up.original_name}
                                        </a>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setStatus(selected.userId, 'approved')}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                                >
                                    Approve
                                </button>

                                <button
                                    onClick={() => setStatus(selected.userId, 'rejected')}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                >
                                    Reject
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="text-gray-500 text-center py-10">
                            Select a user to view their application
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
