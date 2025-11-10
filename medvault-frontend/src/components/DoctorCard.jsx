import React from 'react';
import avatar from '../assets/images/default-avatar.png';
import { Link } from 'react-router-dom';

export default function DoctorCard({ doctor }) {
  return (
    <div style={card}>
      <img src={doctor.avatar || avatar} alt="avatar" style={avatarStyle} />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700 }}>{doctor.firstName} {doctor.lastName}</div>
        <div style={{ fontSize: 13, color: '#666' }}>{doctor.specialization || 'General'}</div>
        <div style={{ marginTop: 6 }}>{doctor.bio || ''}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <Link to={`/doctors/${doctor.doctorId}`} style={linkBtn}>View</Link>
        <Link to={`/book-appointment?doctorId=${doctor.doctorId}`} style={primaryBtn}>Book</Link>
      </div>
    </div>
  );
}

const card = {
  display: 'flex',
  gap: 12,
  padding: 10,
  border: '1px solid #eee',
  borderRadius: 8,
  alignItems: 'center'
};

const avatarStyle = { width: 64, height: 64, borderRadius: 8, objectFit: 'cover' };

const linkBtn = { textDecoration: 'none', padding: '6px 8px', border: '1px solid #ddd', borderRadius: 6, color: '#333' };
const primaryBtn = { textDecoration: 'none', padding: '6px 8px', background: '#2b8aef', color: '#fff', borderRadius: 6 };
