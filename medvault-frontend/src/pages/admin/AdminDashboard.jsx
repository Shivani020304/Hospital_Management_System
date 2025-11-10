import React, { useEffect, useState } from 'react';
import AdminService from '../../services/AdminService';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    AdminService.getAdminStats().then(res => setStats(res.data)).catch(() => setStats(null));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      {stats ? (
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={card}>Doctors: <strong>{stats.doctors}</strong></div>
          <div style={card}>Patients: <strong>{stats.patients}</strong></div>
          <div style={card}>Pending Docs: <strong>{stats.pendingDocuments}</strong></div>
        </div>
      ) : <div>Loading...</div>}
    </div>
  );
}

const card = { padding: 12, border: '1px solid #eee', borderRadius: 8 };
