// import React, { useEffect, useState } from 'react';
// import api from '../api';

// export default function UserDashboard({ token, onEdit }) {
//     const [app, setApp] = useState(null);

//     useEffect(() => {
//         (async () => {
//             try {
//                 const res = await api.request('/user/me', 'GET', null, token);
//                 setApp(res.application);
//             } catch (e) { console.error(e); }
//         })();
//     }, [token]);

//     if (!app) return <div>Loading...</div>;

//     return (
//         <div className="mb-6">
//             <h2 className="font-semibold">Your application</h2>
//             <div>Progress: {app.progress}%</div>
//             <div>Status: {app.status}</div>
//             <button onClick={onEdit} className="mt-2 px-3 py-1 bg-blue-600 text-white rounded">Edit Application</button>
//         </div>
//     );
// }



import React, { useEffect, useState } from 'react';
import api from '../api';

export default function UserDashboard({ token, onEdit }) {
    const [app, setApp] = useState(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await api.request('/user/me', 'GET', null, token);
                setApp(res.application);
            } catch (e) { console.error(e); }
        })();
    }, [token]);

    if (!app) return <div className="text-gray-500 text-center py-10">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-200">
            <h2 className="text-2xl font-bold text-[#D4AF37] mb-4">Your Application</h2>

            <div className="grid grid-cols-2 gap-4 mb-4 text-gray-700">
                <div>
                    <p className="text-gray-500">Progress</p>
                    <p className="font-medium">{app.progress || 0}%</p>
                </div>

                <div>
                    <p className="text-gray-500">Status</p>
                    <p className={`font-medium ${app.status === 'approved' ? 'text-green-600' :
                            app.status === 'rejected' ? 'text-red-600' : 'text-gray-800'
                        }`}>
                        {app.status || 'Pending'}
                    </p>
                </div>
            </div>

            <button
                onClick={onEdit}
                className="mt-4 px-4 py-2 bg-[#D4AF37] text-white rounded-lg font-medium hover:bg-[#bea032] transition"
            >
                Edit Application
            </button>
        </div>
    );
}
