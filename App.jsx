import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'; // <-- Import the global CSS file here
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AppointmentPage from './pages/AppointmentPage';
import ConfirmationPage from './pages/ConfirmationPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Updated routes for better logic */}
        <Route path="/login" element={<LandingPage />} /> 
        <Route path="/" element={<LoginPage />} /> 
        <Route path="/book" element={<AppointmentPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </Router>
  );
}

export default App;