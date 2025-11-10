import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuth from '../../hooks/UseAuth';

export default function DocumentVerification() {
  const { currentUser } = useAuth();
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    api.get('/api/documents/pending').then(res => setDocs(res.data)).catch(() => setDocs([]));
  }, [currentUser]);

  const verify = async (id, approve) => {
    try {
      await api.post(`/api/documents/${id}/verify`, { approved: approve, verifierId: currentUser.id });
      setDocs(prev => prev.filter(d => d.id !== id));
    } catch (e) { alert('Failed'); }
  };

  return (
    <div>
      <h2>Document Verification</h2>
      {docs.length === 0 ? <div>No documents</div> : docs.map(d => (
        <div key={d.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
          <div><strong>Patient:</strong> {d.patientId}</div>
          <div><strong>Type:</strong> {d.type}</div>
          <div>
            <a href={d.fileUrl} target="_blank" rel="noreferrer">Open file</a>
          </div>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => verify(d.id, true)} style={{ marginRight: 8 }}>Approve</button>
            <button onClick={() => verify(d.id, false)}>Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}
