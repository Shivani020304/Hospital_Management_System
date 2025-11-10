import React, { useEffect, useState } from 'react';
import AdminService from '../../services/AdminService';

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    AdminService.listDoctors().then(res => setDoctors(res.data)).catch(() => setDoctors([]));
  }, []);

  const toggleActive = async (id, active) => {
    await AdminService.updateDoctor(id, { active });
    setDoctors(prev => prev.map(d => d.id === id ? {...d, active} : d));
  };

  return (
    <div>
      <h2>Manage Doctors</h2>
      {doctors.map(d => (
        <div key={d.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
          <div><strong>{d.firstName} {d.lastName}</strong></div>
          <div>{d.email}</div>
          <div>
            <button onClick={() => toggleActive(d.id, !d.active)}>{d.active ? 'Disable' : 'Enable'}</button>
          </div>
        </div>
      ))}
    </div>
  );
}
