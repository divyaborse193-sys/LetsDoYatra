
import { Link } from 'react-router-dom';

function DestinationCard({
  destination,
  isFavorite,
  toggleFavorite
}) {
  return (
    <div className="destination-card">

      <img
        src={destination.image}
        alt={destination.name}
      />

      <div className="destination-info">

        <h3>{destination.name}</h3>

        <p>📍 {destination.location}</p>

        <p>{destination.description}</p>

        <h4>Starting from ₹{destination.price}</h4>

        <button
          type="button"
          className="favorite-btn"
          onClick={() => toggleFavorite(destination.id)}
        >
          {isFavorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
        </button>

        <br /><br />

        <Link
          to={`/destinations/${destination.id}`}
          className="view-details-btn"
        >
          View Details →
        </Link>

      </div>
    </div>
  );
}

export default DestinationCard;
