import React, { useEffect, useState } from 'react';
import MedicalRecordService from '../../services/MedicalRecordService';
import useAuth from '../../hooks/UseAuth';

export default function MedicalRecordsView() {
  const { currentUser } = useAuth();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    if (!currentUser) return;
    // get records accessible to this doctor (endpoint assumed)
    MedicalRecordService.getAccessibleRecordsForDoctor(currentUser.id).then(res => setRecords(res.data)).catch(() => setRecords([]));
  }, [currentUser]);

  const download = async (r) => {
    try {
      await MedicalRecordService.downloadRecord(r.id);
    } catch (e) { alert('Download failed'); }
  };

  return (
    <div>
      <h2>Accessible Medical Records</h2>
      {records.map(r => (
        <div key={r.id} style={{ border: '1px solid #eee', padding: 10, marginBottom: 8 }}>
          <div><strong>{r.title}</strong> — {r.category}</div>
          <div>Patient: {r.patientId}</div>
          <button onClick={() => download(r)}>Download</button>
        </div>
      ))}
    </div>
  );
}
