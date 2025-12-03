import React, { useState, useEffect } from 'react';
import api from '../../api';

const sections = ['personal', 'contact', 'education', 'work', 'summary'];

export default function MultiStepForm({ token, onDone }) {
    const [current, setCurrent] = useState(0);
    const [data, setData] = useState({ personal: {}, contact: {}, education: {}, work: {}, summary: {} });
    const [progress, setProgress] = useState(0);
    const [uploads, setUploads] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const res = await api.request('/user/me', 'GET', null, token);
                if (res.application) {
                    setData({
                        personal: res.application.personal || {},
                        contact: res.application.contact || {},
                        education: res.application.education || {},
                        work: res.application.work || {},
                        summary: res.application.summary || {}
                    });
                    setProgress(res.application.progress || 0);
                }
                const u = await api.request('/user/uploads', 'GET', null, token);
                setUploads(u.uploads || []);
            } catch (e) { console.error(e) }
        })();
    }, [token]);

    function setField(section, key, value) {
        setData(prev => ({ ...prev, [section]: { ...(prev[section] || {}), [key]: value } }));
    }

    async function saveSection() {
        const section = sections[current];
        try {
            const res = await api.request('/user/save-section', 'POST', { section, data: data[section] }, token);
            setProgress(res.progress || 0);
            alert('Saved');
        } catch (e) {
            console.error(e);
            alert('Save error');
        }
    }

    async function uploadFile(fieldname, file) {
        const form = new FormData();
        form.append('file', file);
        form.append('fieldname', fieldname);
        try {
            const r = await api.request('/user/upload', 'POST', form, token);
            setUploads(prev => [r.upload, ...prev]);
            alert('Uploaded');
        } catch (e) { console.error(e); alert('Upload error'); }
    }

    const section = sections[current];

    return (
        <div>
            <div className="mb-4">
                <div>Progress: {progress}%</div>
                <div className="h-2 bg-slate-200 rounded">
                    <div style={{ width: `${progress}%` }} className="h-2 bg-green-500 rounded" />
                </div>
            </div>

            <div className="space-y-3">
                <h3 className="font-medium text-lg">Section: {section}</h3>

                {/* simple fields for demo */}
                {section === 'personal' && (
                    <>
                        <input placeholder="First name" value={data.personal.firstName || ''} onChange={e => setField('personal', 'firstName', e.target.value)} className="w-full p-2 border" />
                        <input placeholder="Last name" value={data.personal.lastName || ''} onChange={e => setField('personal', 'lastName', e.target.value)} className="w-full p-2 border" />
                    </>
                )}
                {section === 'contact' && (
                    <>
                        <input placeholder="Phone" value={data.contact.phone || ''} onChange={e => setField('contact', 'phone', e.target.value)} className="w-full p-2 border" />
                        <input placeholder="Address" value={data.contact.address || ''} onChange={e => setField('contact', 'address', e.target.value)} className="w-full p-2 border" />
                    </>
                )}
                {section === 'education' && (
                    <>
                        <input placeholder="Institution" value={data.education.institution || ''} onChange={e => setField('education', 'institution', e.target.value)} className="w-full p-2 border" />
                        <input placeholder="Degree" value={data.education.degree || ''} onChange={e => setField('education', 'degree', e.target.value)} className="w-full p-2 border" />
                    </>
                )}
                {section === 'work' && (
                    <>
                        <input placeholder="Company" value={data.work.company || ''} onChange={e => setField('work', 'company', e.target.value)} className="w-full p-2 border" />
                        <input placeholder="Role" value={data.work.role || ''} onChange={e => setField('work', 'role', e.target.value)} className="w-full p-2 border" />
                    </>
                )}
                {section === 'summary' && (
                    <>
                        <textarea placeholder="Summary" value={data.summary.text || ''} onChange={e => setField('summary', 'text', e.target.value)} className="w-full p-2 border" />
                    </>
                )}

                <div className="flex gap-2">
                    <button onClick={saveSection} className="px-3 py-1 bg-blue-600 text-white rounded">Save</button>
                    <button onClick={() => setCurrent(Math.max(0, current - 1))} className="px-3 py-1 border rounded">Prev</button>
                    <button onClick={() => setCurrent(Math.min(sections.length - 1, current + 1))} className="px-3 py-1 border rounded">Next</button>
                    {current === sections.length - 1 && <button onClick={() => onDone && onDone()} className="px-3 py-1 bg-green-600 text-white rounded">Finish</button>}
                </div>

                <div>
                    <h4 className="font-medium">Uploads</h4>
                    <div className="flex gap-2 items-center">
                        <label className="text-sm">ID:
                            <input type="file" onChange={e => uploadFile('id', e.target.files[0])} />
                        </label>
                        <label className="text-sm">Photo:
                            <input type="file" onChange={e => uploadFile('photo', e.target.files[0])} />
                        </label>
                        <label className="text-sm">Certificate:
                            <input type="file" onChange={e => uploadFile('certificate', e.target.files[0])} />
                        </label>
                    </div>

                    <div className="mt-2">
                        {uploads.map(u => (
                            <div key={u.id} className="p-2 border mb-1">
                                <div>{u.original_name} — <a href={`http://localhost:4000${u.url}`} target="_blank" rel="noreferrer">view</a></div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
