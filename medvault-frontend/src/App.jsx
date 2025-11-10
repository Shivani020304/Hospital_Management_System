import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import PatientDashboard from './pages/patient/PatientDashboard';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import BookAppointment from './pages/patient/BookAppointment';
import PatientAppointments from './pages/patient/PatientAppointments';
import DoctorAppointments from './pages/doctor/DoctorAppointments';
import './App.css';
import PatientProfile from './pages/patient/PatientProfile';
import MedicalRecords from './pages/patient/MedicalRecords';
import Prescriptions from './pages/patient/Prescriptions';
import EmergencyRequest from './pages/patient/EmergencyRequest';
import DocumentPermissions from './pages/patient/DocumentPermissions';
import Reviews from './pages/patient/Reviews';

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Patient routes */}
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        <Route path="/patient/book-appointment" element={<BookAppointment />} />
        <Route path="/patient/appointments" element={<PatientAppointments />} />
        <Route path="/patient/profile" element={<PatientProfile />} />
        <Route path="/patient/Medical-Records" element={<MedicalRecords />} />
        <Route path="/patient/prescriptions" element={<Prescriptions />} />
        {/* <Route path="/patient/emergency" element={<EmergencyRequest />} /> */}
        <Route path="/patient/Reviews" element={<Reviews />} />
        <Route path="/patient/emergency" element={<EmergencyRequest />} />
        <Route path="/patient/permissions" element={<DocumentPermissions />} />



        {/* Doctor routes */}
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        
        {/* Admin route (placeholder) */}
        <Route path="/admin/dashboard" element={<h1>Admin Dashboard</h1>} />
      </Routes>
    </Router>
  );
}

export default App;