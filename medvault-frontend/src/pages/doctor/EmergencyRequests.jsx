import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuth from '../../hooks/UseAuth';

export default function EmergencyRequests() {
  const { currentUser } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    api.get(`/api/emergency/doctor/${currentUser.id}`).then(res => setRequests(res.data)).catch(() => setRequests([]));
  }, [currentUser]);

  const handleRespond = async (id) => {
    try {
      await api.post(`/api/emergency/${id}/respond`, { responderId: currentUser.id });
      setRequests(prev => prev.map(r => r.id === id ? {...r, status: 'RESPONDING'} : r));
    } catch (e) { alert('Failed'); }
  };

  return (
    <div>
      <h2>Emergency Requests</h2>
      {requests.length === 0 ? <div>No emergency requests</div> : requests.map(r => (
        <div key={r.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
          <div><strong>Patient:</strong> {r.patientId}</div>
          <div><strong>Location:</strong> {r.location}</div>
          <div><strong>Status:</strong> {r.status}</div>
          {r.status === 'OPEN' && <button onClick={() => handleRespond(r.id)}>Respond</button>}
        </div>
      ))}
    </div>
  );
}
