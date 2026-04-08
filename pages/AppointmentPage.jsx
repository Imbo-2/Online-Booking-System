import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function AppointmentPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false); // <-- New state for review mode
  
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Proceed to Review screen instead of submitting
  const handleProceedToReview = (e) => {
    e.preventDefault();
    setIsReviewing(true);
  };

  // Step 2: Actually submit to the database
  const handleConfirmAndBook = async () => {
    setLoading(true);
    
    // Save to Supabase
    const { error } = await supabase.from('reservations').insert([formData]);

    if (error) {
      alert('Error booking appointment: ' + error.message);
      setLoading(false);
    } else {
      // Pass the formData securely to the confirmation page
      navigate('/confirmation', { state: { bookingDetails: formData } });
    }
  };

  // --- REVIEW SCREEN RENDER ---
  if (isReviewing) {
    return (
      <div className="form-card">
        <h2>Review Your Booking</h2>
        <p style={{ color: 'var(--text-dark)', marginBottom: '20px' }}>
          Please confirm your details before we finalize your reservation.
        </p>

        <div style={{ backgroundColor: '#fafafa', padding: '15px', borderRadius: '4px', border: '1px solid var(--sage-mid)', marginBottom: '20px' }}>
          <div className="receipt-row"><strong>Name:</strong> <span>{formData.name}</span></div>
          <div className="receipt-row"><strong>Email:</strong> <span>{formData.email}</span></div>
          <div className="receipt-row"><strong>Phone:</strong> <span>{formData.phone}</span></div>
          <div className="receipt-row"><strong>Date:</strong> <span>{formData.date}</span></div>
          <div className="receipt-row"><strong>Time:</strong> <span>{formData.time}</span></div>
          <div className="receipt-row"><strong>Guests:</strong> <span>{formData.guests}</span></div>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <button 
            onClick={handleConfirmAndBook} 
            disabled={loading} 
            className="btn-primary btn-success"
          >
            {loading ? 'Processing...' : 'Confirm & Book'}
          </button>
          
          <button 
            onClick={() => setIsReviewing(false)} 
            disabled={loading} 
            className="btn-primary" 
            style={{ backgroundColor: 'transparent', color: 'var(--sage-dark)', border: '1px solid var(--sage-dark)' }}
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  // --- STANDARD FORM RENDER ---
  return (
    <div className="form-card">
      <h2>Book Your Table</h2>
      <form onSubmit={handleProceedToReview} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input type="text" name="name" value={formData.name} placeholder="Full Name" required onChange={handleChange} className="input-field" />
        <input type="email" name="email" value={formData.email} placeholder="Email Address" required onChange={handleChange} className="input-field" />
        <input type="tel" name="phone" value={formData.phone} placeholder="Phone Number" required onChange={handleChange} className="input-field" />
        
        <div className="input-row">
          <input type="date" name="date" value={formData.date} required onChange={handleChange} className="input-field" />
          <input type="time" name="time" value={formData.time} required onChange={handleChange} className="input-field" />
        </div>

        <select name="guests" value={formData.guests} required onChange={handleChange} className="input-field">
          <option value="1">1 Guest</option>
          <option value="2">2 Guests</option>
          <option value="3">3 Guests</option>
          <option value="4">4 Guests</option>
          <option value="5">5+ Guests (Call Us)</option>
        </select>

        <button type="submit" className="btn-primary">
          Sumbit Details
        </button>
      </form>
    </div>
  );
}