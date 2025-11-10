import React, { useEffect, useState } from 'react';
import appointmentService from '../../services/appointmentService';
import useAuth from '../../hooks/UseAuth';
import AppointmentCard from '../../components/AppointmentCard';

export default function BookingRequests() {
  const { currentUser } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    appointmentService.listDoctorAppointments(currentUser.id).then(res => setAppointments(res.data)).catch(() => setAppointments([]));
  }, [currentUser]);

  const confirm = async (id) => {
    try {
      await appointmentService.updateStatus(id, 'CONFIRMED');
      setAppointments(prev => prev.map(a => a.appointmentId === id ? {...a, status: 'CONFIRMED'} : a));
    } catch (e) { alert('Failed'); }
  };

  const reject = async (id) => {
    try {
      await appointmentService.updateStatus(id, 'REJECTED');
      setAppointments(prev => prev.map(a => a.appointmentId === id ? {...a, status: 'REJECTED'} : a));
    } catch (e) { alert('Failed'); }
  };

  return (
    <div>
      <h2>Booking Requests</h2>
      {appointments.length === 0 ? <div>No appointments</div> : appointments.map(a => (
        <AppointmentCard key={a.appointmentId} appt={a} onConfirm={confirm} onReject={reject} />
      ))}
    </div>
  );
}
