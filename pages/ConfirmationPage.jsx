import { useLocation, useNavigate } from 'react-router-dom';

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const details = location.state?.bookingDetails;

  return (
    <div className="centered-content page-container">
      <h1 style={{ color: '#28a745' }}>Booking Confirmed!</h1>
      <p>Thank you! We look forward to serving you.</p>

      {details && (
        <div className="receipt-card">
          <h3 className="receipt-header">Reservation Details</h3>
          <div className="receipt-row"><strong>Name:</strong> <span>{details.name}</span></div>
          <div className="receipt-row"><strong>Email:</strong> <span>{details.email}</span></div>
          <div className="receipt-row"><strong>Date:</strong> <span>{details.date}</span></div>
          <div className="receipt-row"><strong>Time:</strong> <span>{details.time}</span></div>
          <div className="receipt-row"><strong>Party Size:</strong> <span>{details.guests}</span></div>
        </div>
      )}
      
      <button onClick={() => navigate('/')} className="btn-primary">
        Return to Home
      </button>
    </div>
  );
}