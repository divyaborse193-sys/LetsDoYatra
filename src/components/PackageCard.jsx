
import { useState } from "react";

function PackageCard({ packageInfo }) {

  const [showDetails, setShowDetails] = useState(false);

  // Get destination from package name
  const destination = packageInfo.name
    .replace(" Adventure Package", "")
    .replace(" Holiday Package", "")
    .replace(" Beach Package", "");

  return (
    <div className="package-card">

      <div className="package-image">
        <img
          src={packageInfo.image}
          alt={packageInfo.name}
        />
      </div>

      <div className="package-info">

        <h3>{packageInfo.name}</h3>

        <p>{packageInfo.description}</p>

        <p>📍 Destination: {destination}</p>

        <p>🗓️ Duration: {packageInfo.duration}</p>

        <h4>💰 Price: ₹{packageInfo.price}</h4>

        <button
          className="view-details-btn"
          onClick={() => setShowDetails(!showDetails)}
        >
          {showDetails ? "Hide Details" : "View Details"}
        </button>

        {showDetails && (
          <div className="package-extra-details">

            <h4>Package Highlights</h4>

            <ul>
              <li>Explore popular attractions</li>
              <li>Enjoy a memorable holiday</li>
              <li>Discover local culture and experiences</li>
            </ul>

            <p>
              Destination: {destination}
            </p>

            <p>
              Trip Duration: {packageInfo.duration}
            </p>

            <p>
              Package Price: ₹{packageInfo.price}
            </p>

          </div>
        )}

      </div>
    </div>
  );
}

export default PackageCard;
