import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Students from './pages/Students';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/students"
        element={
          <PrivateRoute>
            <Students />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/students" replace />} />
    </Routes>
  );
}