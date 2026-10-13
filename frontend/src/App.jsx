import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import AllocateRooms from './pages/AllocateRooms';
import MyRoom from './pages/MyRoom';
import MyComplaints from './pages/MyComplaints';
import AdminComplaints from './pages/AdminComplaints';
import ComplaintAnalytics from './pages/ComplaintAnalytics';
import MyFees from './pages/MyFees';
import AdminFees from './pages/AdminFees';
import MyAttendance from './pages/MyAttendance';
import AdminAttendance from './pages/AdminAttendance';
import AdminQR from './pages/AdminQR';
import ScanAttendance from './pages/ScanAttendance';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/rooms" element={<ProtectedRoute><Rooms /></ProtectedRoute>} />
      <Route path="/allocate-rooms" element={<ProtectedRoute><AllocateRooms /></ProtectedRoute>} />
      <Route path="/my-room" element={<ProtectedRoute><MyRoom /></ProtectedRoute>} />
      <Route path="/my-complaints" element={<ProtectedRoute><MyComplaints /></ProtectedRoute>} />
      <Route path="/admin-complaints" element={<ProtectedRoute><AdminComplaints /></ProtectedRoute>} />
      <Route path="/complaint-analytics" element={<ProtectedRoute><ComplaintAnalytics /></ProtectedRoute>} />
      <Route path="/my-fees" element={<ProtectedRoute><MyFees /></ProtectedRoute>} />
      <Route path="/admin-fees" element={<ProtectedRoute><AdminFees /></ProtectedRoute>} />
      <Route path="/my-attendance" element={<ProtectedRoute><MyAttendance /></ProtectedRoute>} />
      <Route path="/admin-attendance" element={<ProtectedRoute><AdminAttendance /></ProtectedRoute>} />
      <Route path="/attendance-qr" element={<ProtectedRoute><AdminQR /></ProtectedRoute>} />
      <Route path="/scan" element={<ProtectedRoute><ScanAttendance /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;