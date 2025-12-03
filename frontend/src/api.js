const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";

async function request(path, method = 'GET', body = null, token = null) {
    const opts = { method, headers: {} };
    if (body && !(body instanceof FormData)) {
        opts.headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(body);
    } else if (body instanceof FormData) {
        opts.body = body;
    }
    if (token) opts.headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${API_BASE}${path}`, opts);
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
}

export default { request };



// // api.js
// const API_URL = import.meta.env.VITE_API_URL;

// export default {
//     async request(endpoint, method = 'GET', body) {
//         const res = await fetch(`${API_URL}${endpoint}`, {
//             method,
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: body ? JSON.stringify(body) : undefined,
//         });
//         return res.json();
//     }
// };
