// API Base URL
export const API_BASE_URL = 'http://localhost:8080/api';

// App Routes
export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Patient routes
  PATIENT_DASHBOARD: '/patient/dashboard',
  PATIENT_PROFILE: '/patient/profile',
  BOOK_APPOINTMENT: '/patient/book-appointment',
  PATIENT_APPOINTMENTS: '/patient/appointments',
  MEDICAL_RECORDS: '/patient/medical-records',
  PRESCRIPTIONS: '/patient/prescriptions',
  REVIEWS: '/patient/reviews',
  EMERGENCY_REQUEST: '/patient/emergency',
  DOCUMENT_PERMISSIONS: '/patient/permissions',
  
  // Doctor routes
  DOCTOR_DASHBOARD: '/doctor/dashboard',
  DOCTOR_PROFILE: '/doctor/profile',
  CREATE_SLOTS: '/doctor/slots',
  DOCTOR_APPOINTMENTS: '/doctor/appointments',
  BOOKING_REQUESTS: '/doctor/requests',
  PATIENTS_LIST: '/doctor/patients',
  DOCTOR_MEDICAL_RECORDS: '/doctor/records',
  REVIEWS_RATINGS: '/doctor/reviews',
  DOCTOR_EMERGENCY: '/doctor/emergency',
  DOCTOR_VERIFY: '/doctor/verify',
  
  // Admin routes
  ADMIN_DASHBOARD: '/admin/dashboard',
  MANAGE_DOCTORS: '/admin/doctors',
  MANAGE_PATIENTS: '/admin/patients',
  VERIFY_DOCUMENTS: '/admin/verify'
};

// User Roles
export const USER_ROLES = {
  PATIENT: 'PATIENT',
  DOCTOR: 'DOCTOR',
  ADMIN: 'ADMIN'
};

// Appointment Status
export const APPOINTMENT_STATUS = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
  COMPLETED: 'COMPLETED'
};

// Status Colors
export const STATUS_COLORS = {
  PENDING: '#f39c12',
  CONFIRMED: '#27ae60',
  COMPLETED: '#3498db',
  CANCELLED: '#e74c3c'
};

// Menu Items for Patient
export const PATIENT_MENU = [
  { icon: '📊', label: 'Dashboard', path: ROUTES.PATIENT_DASHBOARD },
  { icon: '📅', label: 'Book Appointment', path: ROUTES.BOOK_APPOINTMENT },
  { icon: '📋', label: 'My Appointments', path: ROUTES.PATIENT_APPOINTMENTS },
  { icon: '👤', label: 'My Profile', path: ROUTES.PATIENT_PROFILE },
  { icon: '📁', label: 'Medical Records', path: ROUTES.MEDICAL_RECORDS },
  { icon: '💊', label: 'Prescriptions', path: ROUTES.PRESCRIPTIONS },
  { icon: '⭐', label: 'Reviews', path: ROUTES.REVIEWS },
  { icon: '🚨', label: 'Emergency Request', path: ROUTES.EMERGENCY_REQUEST },
  { icon: '🔐', label: 'Document Permissions', path: ROUTES.DOCUMENT_PERMISSIONS }
];

// Menu Items for Doctor
export const DOCTOR_MENU = [
  { icon: '📊', label: 'Dashboard', path: ROUTES.DOCTOR_DASHBOARD },
  { icon: '👤', label: 'My Profile', path: ROUTES.DOCTOR_PROFILE },
  { icon: '🕐', label: 'Create Slots', path: ROUTES.CREATE_SLOTS },
  { icon: '📅', label: 'My Appointments', path: ROUTES.DOCTOR_APPOINTMENTS },
  { icon: '📬', label: 'Booking Requests', path: ROUTES.BOOKING_REQUESTS },
  { icon: '👥', label: 'Patients', path: ROUTES.PATIENTS_LIST },
  { icon: '📁', label: 'Medical Records', path: ROUTES.DOCTOR_MEDICAL_RECORDS },
  { icon: '⭐', label: 'Reviews & Ratings', path: ROUTES.REVIEWS_RATINGS },
  { icon: '🚨', label: 'Emergency Requests', path: ROUTES.DOCTOR_EMERGENCY },
  { icon: '✅', label: 'Document Verification', path: ROUTES.DOCTOR_VERIFY }
];

// Menu Items for Admin
export const ADMIN_MENU = [
  { icon: '📊', label: 'Dashboard', path: ROUTES.ADMIN_DASHBOARD },
  { icon: '👨‍⚕️', label: 'Manage Doctors', path: ROUTES.MANAGE_DOCTORS },
  { icon: '👥', label: 'Manage Patients', path: ROUTES.MANAGE_PATIENTS },
  { icon: '✅', label: 'Document Verification', path: ROUTES.VERIFY_DOCUMENTS }
];