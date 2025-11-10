import React, { useState } from 'react';
import api from '../../services/api';
import useAuth from '../../hooks/UseAuth';

export default function CreateSlots() {
  const { currentUser } = useAuth();
  const [date, setDate] = useState('');
  const [start, setStart] = useState('');
  const [duration, setDuration] = useState(30);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!currentUser) return alert('Login required');
    try {
      const payload = {
        date,
        startTime: start,
        durationMinutes: duration
      };
      // backend endpoint assumed: POST /api/doctors/{id}/slots
      await api.post(`/api/doctors/${currentUser.id}/slots`, payload);
      alert('Slot created');
      setDate(''); setStart('');
    } catch (err) {
      alert('Failed to create slot');
    }
  };

  return (
    <div>
      <h2>Create Slots</h2>
      <form onSubmit={handleCreate}>
        <div>
          <label>Date: <input type="date" value={date} onChange={e => setDate(e.target.value)} required /></label>
        </div>
        <div>
          <label>Start time: <input type="time" value={start} onChange={e => setStart(e.target.value)} required /></label>
        </div>
        <div>
          <label>Duration: <input type="number" value={duration} onChange={e => setDuration(e.target.value)} /></label>
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

