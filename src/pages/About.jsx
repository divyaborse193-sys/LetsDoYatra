
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="about-page">

      <section className="about-banner">
        <h1>About LetsDoYatra</h1>
        <p>Your Journey, Your Story.</p>
      </section>

      <section className="about-content">

        <h2>Explore the World With Us</h2>

        <p>
          Welcome to LetsDoYatra, your travel companion
          for discovering beautiful destinations and
          planning memorable journeys.
        </p>

        <p>
          Explore destinations, discover travel packages
          and plan your dream vacations with us.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to make travel exploration
          simple, enjoyable and accessible for everyone.
        </p>

        <Link to="/destinations" className="about-btn">
          Explore Destinations →
        </Link>

      </section>

    </div>
  );
}

export default About;
