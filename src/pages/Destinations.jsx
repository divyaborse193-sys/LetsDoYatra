
import DestinationList from "../components/DestinationList";

function Destinations({ favorites, toggleFavorite }) {
  return (
    <div className="destinations-page">
      <h1>Explore Destinations</h1>
      <p>Discover beautiful places and plan your next trip.</p>

      <DestinationList
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default Destinations;
