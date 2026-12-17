
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

import destinations from '../data/destinations.json';
import allPackages from '../data/packages.json';

function Home() {
  const [search, setSearch] = useState('');

  // Display only actual tour packages
  const packages = allPackages.filter(
    (packageInfo) => packageInfo.duration
  );

  // Search destinations from local JSON data
  const filteredDestinations = destinations.filter((destination) =>
    destination.name.toLowerCase().includes(search.toLowerCase()) ||
    destination.location.toLowerCase().includes(search.toLowerCase())
  );

  // Show six featured destinations by default
  const displayedDestinations = search
    ? filteredDestinations
    : destinations.slice(0, 6);

  // Show three popular packages
  const popularPackages = packages.slice(0, 3);

  const categories = [
    { icon: '🏖️', name: 'Beach Holidays', description: 'Relax by beautiful beaches' },
    { icon: '🏔️', name: 'Mountain Trips', description: 'Explore mountains and nature' },
    { icon: '🏙️', name: 'City Adventures', description: 'Discover exciting cities' },
    { icon: '🧗', name: 'Adventure Trips', description: 'Enjoy exciting experiences' }
  ];

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">DISCOVER THE WORLD</p>

          <h1>
           <span> Your </span>Journey
                          <br />
            Your<span> Story.</span>
          </h1>

          <p className="hero-description">
            Discover new destinations, experience new cultures,
            and create memories that last forever.
          </p>

          <Link to="/destinations" className="hero-btn">
            Explore Destinations →
          </Link>
        </div>
      </section>

      {/* DASHBOARD SUMMARY */}
      <section className="home-stats">
        <div className="stat-card">
          <span>🌍</span>
          <h2>{destinations.length}+</h2>
          <p>Destinations</p>
        </div>

        <div className="stat-card">
          <span>🧳</span>
          <h2>{packages.length}+</h2>
          <p>Tour Packages</p>
        </div>

        <div className="stat-card">
          <span>❤️</span>
          <h2>Personal</h2>
          <p>Favorite Destinations</p>
        </div>

        <div className="stat-card">
          <span>✈️</span>
          <h2>Explore</h2>
          <p>New Experiences</p>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="search-section">
        <h2>Find Your Next Destination</h2>
        <p>Where would you like to go?</p>

        <div className="search-box">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by destination or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="destinations-section">
        <div className="section-heading">
          <div>
            <p className="section-tag">EXPLORE PLACES</p>
            <h2>{search ? 'Search Results' : 'Featured Destinations'}</h2>
          </div>

          <Link to="/destinations" className="view-all">
            View All →
          </Link>
        </div>

        <div className="destination-grid">
          {displayedDestinations.length > 0 ? (
            displayedDestinations.map((destination) => (
              <div className="destination-card" key={destination.id}>
                <img
                  src={destination.image}
                  alt={destination.name}
                />

                <div className="destination-info">
                  <h3>{destination.name}</h3>
                  <p>📍 {destination.location}</p>
                  <p>{destination.description}</p>

                  <div className="destination-bottom">
                    <span>Starting from ₹{destination.price}</span>
                    <Link to={`/destinations/${destination.id}`}>
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="no-results">
              No destinations found. Try another search.
            </p>
          )}
        </div>
      </section>

      {/* TRAVEL CATEGORIES */}
      <section className="category-section">
        <div className="section-heading">
          <div>
            <p className="section-tag">FIND YOUR STYLE</p>
            <h2>Explore By Category</h2>
          </div>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to="/destinations"
              className="category-card"
              key={category.name}
            >
              <span>{category.icon}</span>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <strong>Explore Now →</strong>
            </Link>
          ))}
        </div>
      </section>

      {/* POPULAR PACKAGES */}
      <section className="home-packages-section">
        <div className="section-heading">
          <div>
            <p className="section-tag">TRAVEL MORE, WORRY LESS</p>
            <h2>Popular Tour Packages</h2>
          </div>

          <Link to="/packages" className="view-all">
            View All →
          </Link>
        </div>

        <div className="home-package-grid">
          {popularPackages.map((packageInfo) => (
            <div className="home-package-card" key={packageInfo.id}>
              <img
                src={packageInfo.image}
                alt={packageInfo.name}
              />

              <div className="home-package-info">
                <h3>{packageInfo.name}</h3>
                <p>{packageInfo.description}</p>
                <p>🗓️ {packageInfo.duration}</p>
                <h4>₹{packageInfo.price}</h4>

                <Link to="/packages">
                  View Package →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROMOTIONAL SECTION */}
      <section className="home-promo">
        <p>MAKE YOUR NEXT TRIP SPECIAL</p>
        <h2>Adventure is Calling!</h2>
        <p>
          Your dream destination is waiting. Explore our holiday
          packages and start planning your next journey.
        </p>

        <Link to="/packages" className="cta-btn">
          Discover Packages →
        </Link>
      </section>

      {/* BOTTOM CALL TO ACTION */}
      <section className="home-cta">
        <h2>Your Next Adventure Starts Here!</h2>
        <p>Discover new places and make unforgettable memories.</p>

        <Link to="/destinations" className="cta-btn">
          Start Exploring →
        </Link>
      </section>

    </div>
  );
}

export default Home;
