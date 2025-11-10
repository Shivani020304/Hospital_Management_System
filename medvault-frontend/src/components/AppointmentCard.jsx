import React from 'react';

export default function AppointmentCard({ appt, onConfirm, onReject, onCancel, showActions = true }) {
  const scheduled = new Date(appt.scheduledAt).toLocaleString();

  return (
    <div style={card}>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700 }}>{appt.doctorName ? `Dr. ${appt.doctorName}` : `Patient: ${appt.patientName}`}</div>
        <div style={{ fontSize: 13, color: '#666' }}>{scheduled}</div>
        <div style={{ marginTop: 6 }}>{appt.patientNote}</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontWeight: 700 }}>{appt.status}</div>

        {showActions && appt.status === 'PENDING' && (
          <>
            {onConfirm && <button onClick={() => onConfirm(appt.appointmentId)} style={btn}>Confirm</button>}
            {onReject && <button onClick={() => onReject(appt.appointmentId)} style={{ ...btn, background: '#f66' }}>Reject</button>}
          </>
        )}

        {showActions && appt.status === 'CONFIRMED' && onCancel && (
          <button onClick={() => onCancel(appt.appointmentId)} style={{ ...btn, background: '#aaa' }}>Cancel</button>
        )}
      </div>
    </div>
  );
}

const card = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: 12,
  border: '1px solid #eee',
  borderRadius: 8,
  marginBottom: 10,
};

const btn = {
  padding: '6px 10px',
  background: '#2b8aef',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  cursor: 'pointer'
};
