
import { useState } from "react";
import packages from "../data/packages.json";
import PackageCard from "../components/PackageCard";

function Packages() {

  const [selectedPrice, setSelectedPrice] = useState("All");
  const [selectedDuration, setSelectedDuration] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // Display only actual tour packages
  const tourPackages = packages.filter(
    (packageInfo) => packageInfo.duration
  );

  // Apply filters
  let filteredPackages = tourPackages.filter((packageInfo) => {

    const price = Number(packageInfo.price);
    const days = parseInt(packageInfo.duration, 10);

    let matchesPrice = true;
    let matchesDuration = true;

    if (selectedPrice === "under20") {
      matchesPrice = price < 20000;
    } else if (selectedPrice === "20to40") {
      matchesPrice = price >= 20000 && price <= 40000;
    } else if (selectedPrice === "above40") {
      matchesPrice = price > 40000;
    }

    if (selectedDuration === "short") {
      matchesDuration = days <= 3;
    } else if (selectedDuration === "medium") {
      matchesDuration = days >= 4 && days <= 5;
    } else if (selectedDuration === "long") {
      matchesDuration = days >= 6;
    }

    return matchesPrice && matchesDuration;
  });

  // Sort packages by price
  if (sortOrder === "lowToHigh") {
    filteredPackages.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "highToLow") {
    filteredPackages.sort((a, b) => b.price - a.price);
  }

  const resetFilters = () => {
    setSelectedPrice("All");
    setSelectedDuration("All");
    setSortOrder("default");
  };

  return (
    <div className="packages-page">

      <h1>Explore Tour Packages</h1>
      <p>Choose the perfect holiday package for your next trip.</p>

      <div className="package-filters">

        <select
          value={selectedPrice}
          onChange={(e) => setSelectedPrice(e.target.value)}
        >
          <option value="All">All Prices</option>
          <option value="under20">Under ₹20,000</option>
          <option value="20to40">₹20,000 – ₹40,000</option>
          <option value="above40">Above ₹40,000</option>
        </select>

        <select
          value={selectedDuration}
          onChange={(e) => setSelectedDuration(e.target.value)}
        >
          <option value="All">All Durations</option>
          <option value="short">1–3 Days</option>
          <option value="medium">4–5 Days</option>
          <option value="long">6+ Days</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Order</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>

        <button onClick={resetFilters}>
          Reset Filters
        </button>

      </div>

      <p className="package-count">
        Showing {filteredPackages.length} packages
      </p>

      {filteredPackages.length > 0 ? (
        <div className="package-list">
          {filteredPackages.map((packageInfo) => (
            <PackageCard
              key={packageInfo.id}
              packageInfo={packageInfo}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No Packages Found!</h2>
          <p>Try changing your price or duration filters.</p>
        </div>
      )}

    </div>
  );
}

export default Packages;
