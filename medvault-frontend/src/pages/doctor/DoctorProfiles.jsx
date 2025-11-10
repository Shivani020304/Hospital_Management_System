import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import DoctorCard from '../../components/DoctorCard';

export default function DoctorProfiles() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    api.get('/api/doctors').then(res => setDoctors(res.data)).catch(() => setDoctors([]));
  }, []);

  return (
    <div>
      <h2>Doctor Profiles</h2>
      {doctors.map(d => <DoctorCard key={d.doctorId} doctor={d} />)}
    </div>
  );
}
