import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="page-container centered-content hero-section">
      <h1 className="hero-title">Welcome to Hacienda Bistro</h1>
      <p className="hero-subtitle">
        Experience the best dining in town. Reserve your table today.
      </p>
      
      <button onClick={() => navigate('/book')} className="btn-primary btn-large">
        Book an Appointment
      </button>
    </div>
  );
}