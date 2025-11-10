import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import useAuth from '../../hooks/UseAuth';

export default function PatientList() {
  const { currentUser } = useAuth();
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    api.get(`/api/doctors/${currentUser.id}/patients`).then(res => setPatients(res.data)).catch(() => setPatients([]));
  }, [currentUser]);

  return (
    <div>
      <h2>My Patients</h2>
      <ul>
        {patients.map(p => (
          <li key={p.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
            <div><strong>{p.firstName} {p.lastName}</strong></div>
            <div>{p.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
