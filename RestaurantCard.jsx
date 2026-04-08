import { useNavigate } from 'react-router-dom';

export default function RestaurantCard({ restaurant }) {
  const navigate = useNavigate();

  return (
    <div style={cardStyle}>
      {/* Image Section */}
      <div style={imageContainerStyle}>
        {restaurant.image_url ? (
          <img 
            src={restaurant.image_url} 
            alt={restaurant.name} 
            style={imageStyle} 
          />
        ) : (
          <div style={placeholderStyle}>
            <span style={{ fontSize: '2rem' }}>🍽️</span>
          </div>
        )}
      </div>

      {/* Details Section */}
      <div style={detailsStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <h3 style={titleStyle}>{restaurant.name}</h3>
          <div style={ratingStyle}>⭐ {restaurant.rating || 'New'}</div>
        </div>
        
        <p style={infoStyle}>
          <span style={{ marginRight: '5px' }}>🍲</span> 
          {restaurant.cuisine || 'Various Cuisines'}
        </p>
        <p style={infoStyle}>
          <span style={{ marginRight: '5px' }}>📍</span> 
          {restaurant.location || 'City Center'}
        </p>
        
        <button 
          onClick={() => navigate(`/book/${restaurant.id}`)}
          style={buttonStyle}
        >
          Select & Book
        </button>
      </div>
    </div>
  );
}

// --- CSS-in-JS Styles ---
const cardStyle = {
  border: '1px solid #e0e0e0',
  borderRadius: '12px',
  overflow: 'hidden',
  backgroundColor: '#fff',
  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  display: 'flex',
  flexDirection: 'column',
};

const imageContainerStyle = {
  height: '180px',
  backgroundColor: '#f8f9fa',
  borderBottom: '1px solid #eee',
};

const imageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const placeholderStyle = {
  width: '100%',
  height: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#e9ecef',
  color: '#adb5bd',
};

const detailsStyle = {
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
};

const titleStyle = {
  margin: '0',
  fontSize: '1.2rem',
  color: '#333',
  fontWeight: 'bold',
  flex: 1,
};

const ratingStyle = {
  backgroundColor: '#fff3cd',
  color: '#856404',
  padding: '4px 8px',
  borderRadius: '4px',
  fontSize: '0.9rem',
  fontWeight: 'bold',
};

const infoStyle = {
  margin: '4px 0',
  color: '#666',
  fontSize: '0.95rem',
  display: 'flex',
  alignItems: 'center',
};

const buttonStyle = {
  marginTop: 'auto', // Pushes the button to the bottom of the card
  padding: '12px',
  backgroundColor: '#007BFF',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  fontWeight: 'bold',
  cursor: 'pointer',
  width: '100%',
};