
import { useParams, Link } from 'react-router-dom';
import destinations from '../data/destinations.json';

function DestinationDetails() {

  const { id } = useParams();

  const destination = destinations.find(
    (item) => String(item.id) === id
  );

  // Handle invalid destination ID
  if (!destination) {
    return (
      <div className="destination-not-found">
        <h2>Destination Not Found!</h2>
        <p>Sorry, this destination is not available.</p>

        <Link to="/destinations">
          Explore Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="destination-details">

      <div className="details-image">
        <img
          src={destination.image}
          alt={destination.name}
        />
      </div>

      <div className="details-content">

        <span className="details-location">
          📍 {destination.location}
        </span>

        <h1 className="destination-title">
          {destination.name}
        </h1>

        <p>{destination.description}</p>

        <h3>Starting Price: ₹{destination.price}</h3>

        <div className="extra-details">

          <h2>Explore {destination.name}</h2>

          <h3>📍 Top Attractions</h3>
          <ul>
            {destination.attractions?.map((place, index) => (
              <li key={index}>{place}</li>
            ))}
          </ul>

          <h3>🌤️ Best Time to Visit</h3>
          <p>{destination.bestTimeToVisit || 'Information not available'}</p>

          <h3>💰 Estimated Budget</h3>
          <p>{destination.estimatedBudget || 'Information not available'}</p>

          <h3>🚗 Travel Information</h3>
          <p>{destination.travelInformation || 'Information not available'}</p>

          <h3>🗓️ Recommended Duration</h3>
          <p>{destination.duration || 'Information not available'}</p>

        </div>

        <Link to="/contact" className="details-btn">
          Plan Your Trip
        </Link>

        <br /><br />

        <Link to="/destinations">
          ← Back to Destinations
        </Link>

      </div>

    </div>
  );
}

export default DestinationDetails;
