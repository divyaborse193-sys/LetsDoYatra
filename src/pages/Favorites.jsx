
import destinations from "../data/destinations.json";
import DestinationCard from "../components/DestinationCard";

function Favorites({ favorites, toggleFavorite }) {

  const favoriteDestinations = destinations.filter((destination) =>
    favorites.includes(String(destination.id))
  );

  return (
    <div className="favorites-page">

      <h1>My Favorite Destinations ❤️</h1>
      <p>Your saved destinations are waiting for you!</p>

      {favoriteDestinations.length > 0 ? (

        <div className="destination-list">
          {favoriteDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              isFavorite={true}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>

      ) : (

        <div className="empty-favorites">
          <h2>No Favorites Yet! 💔</h2>
          <p>
            You haven't added any destinations to your favorites.
          </p>
          <p>Explore destinations and save your favorite places!</p>
        </div>

      )}

    </div>
  );
}

export default Favorites;
