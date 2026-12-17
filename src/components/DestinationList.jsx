
import { useState } from "react";
import destinations from "../data/destinations.json";
import DestinationCard from "./DestinationCard";

function DestinationList({ favorites, toggleFavorite }) {
  const [search, setSearch] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedBudget, setSelectedBudget] = useState("All");

  const regions = [
    "All",
    ...new Set(destinations.map((destination) => destination.location))
  ];

  const filteredDestinations = destinations.filter((destination) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      destination.name.toLowerCase().includes(searchText) ||
      destination.location.toLowerCase().includes(searchText);

    const matchesRegion =
      selectedRegion === "All" ||
      destination.location === selectedRegion;

    const price = Number(destination.price);

    let matchesBudget = true;

    if (selectedBudget === "under20") {
      matchesBudget = price < 20000;
    } else if (selectedBudget === "20to40") {
      matchesBudget = price >= 20000 && price <= 40000;
    } else if (selectedBudget === "40to60") {
      matchesBudget = price > 40000 && price <= 60000;
    } else if (selectedBudget === "above60") {
      matchesBudget = price > 60000;
    }

    return matchesSearch && matchesRegion && matchesBudget;
  });

  const resetFilters = () => {
    setSearch("");
    setSelectedRegion("All");
    setSelectedBudget("All");
  };

  return (
    <div className="destination-container">

      <div className="destination-filters">
        <input
          type="text"
          placeholder="Search by destination or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="destination-search"
        />

        <select
          value={selectedRegion}
          onChange={(e) => setSelectedRegion(e.target.value)}
          className="filter-select"
        >
          {regions.map((region) => (
            <option key={region} value={region}>
              {region === "All" ? "All Locations" : region}
            </option>
          ))}
        </select>

        <select
          value={selectedBudget}
          onChange={(e) => setSelectedBudget(e.target.value)}
          className="filter-select"
        >
          <option value="All">All Budgets</option>
          <option value="under20">Under ₹20,000</option>
          <option value="20to40">₹20,000 – ₹40,000</option>
          <option value="40to60">₹40,001 – ₹60,000</option>
          <option value="above60">Above ₹60,000</option>
        </select>

        <button
          type="button"
          className="reset-filter-btn"
          onClick={resetFilters}
        >
          Reset Filters
        </button>
      </div>

      <p className="destination-count">
        Showing {filteredDestinations.length} destinations
      </p>

      {filteredDestinations.length > 0 ? (
        <div className="destination-list">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              isFavorite={favorites.includes(String(destination.id))}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="no-destinations">
          <h2>No Destinations Found!</h2>
          <p>
            Sorry, no destinations match your search or filters.
            Try another destination or change your budget.
          </p>
          <button onClick={resetFilters}>
            Clear Filters
          </button>
        </div>
      )}

    </div>
  );
}

export default DestinationList;
