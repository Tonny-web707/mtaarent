
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { usePropertyContext } from "../context/PropertyContext";

function Properties() {
  const { properties, loading, error } = usePropertyContext();

  // Read search filters from the homepage URL
  const [searchParams] = useSearchParams();

  // Initialize filter states using URL parameters
  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get("location") || ""
  );

  const [propertyType, setPropertyType] = useState(
    () => searchParams.get("type") || "All"
  );

  const [minRent, setMinRent] = useState(
    () => searchParams.get("minRent") || ""
  );

  const [maxRent, setMaxRent] = useState(
    () => searchParams.get("maxRent") || ""
  );

  // Validate the selected rent range
  const invalidRentRange =
    minRent !== "" &&
    maxRent !== "" &&
    Number(minRent) > Number(maxRent);

  // Filter properties
  const filteredProperties = properties.filter((property) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (property.title || "").toLowerCase().includes(search) ||
      (property.location || "").toLowerCase().includes(search) ||
      (property.county || "").toLowerCase().includes(search);

    const matchesType =
      propertyType === "All" ||
      (property.type || "").toLowerCase() ===
        propertyType.toLowerCase();

    const price = Number(property.price);

    const matchesMinRent =
      minRent === "" || price >= Number(minRent);

    const matchesMaxRent =
      maxRent === "" || price <= Number(maxRent);

    return (
      matchesSearch &&
      matchesType &&
      matchesMinRent &&
      matchesMaxRent
    );
  });

  // Clear all filters
  function clearFilters() {
    setSearchTerm("");
    setPropertyType("All");
    setMinRent("");
    setMaxRent("");
  }

  if (loading) {
    return (
      <main className="properties-page">
        <h2>Finding available houses...</h2>
      </main>
    );
  }

  if (error) {
    return (
      <main className="properties-page">
        <h2>Unable to load properties</h2>
        <p>{error}</p>
      </main>
    );
  }

  return (
    <main className="properties-page">
      <div className="properties-heading">
        <h1>Find Your Perfect Home</h1>

        <p>
          Discover affordable bedsitters, studios and apartments
          across Kenya.
        </p>
      </div>

      {/* Search and filter section */}
      <section className="filter-panel">
        <h2>Find a Rental Property</h2>

        <div className="filter-grid">
          {/* Search by name or location */}
          <div className="filter-group">
            <label htmlFor="search">
              Search Location or Property
            </label>

            <input
              id="search"
              type="search"
              placeholder="e.g. Roysambu, Nairobi"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
            />
          </div>

          {/* Property type */}
          <div className="filter-group">
            <label htmlFor="propertyType">
              Property Type
            </label>

            <select
              id="propertyType"
              value={propertyType}
              onChange={(event) =>
                setPropertyType(event.target.value)
              }
            >
              <option value="All">All Properties</option>
              <option value="Bedsitter">Bedsitter</option>
              <option value="Studio">Studio</option>
              <option value="Apartment">Apartment</option>
            </select>
          </div>

          {/* Minimum rent */}
          <div className="filter-group">
            <label htmlFor="minRent">
              Minimum Rent (KSh)
            </label>

            <input
              id="minRent"
              type="number"
              min="0"
              placeholder="e.g. 5000"
              value={minRent}
              onChange={(event) =>
                setMinRent(event.target.value)
              }
            />
          </div>

          {/* Maximum rent */}
          <div className="filter-group">
            <label htmlFor="maxRent">
              Maximum Rent (KSh)
            </label>

            <input
              id="maxRent"
              type="number"
              min="0"
              placeholder="e.g. 20000"
              value={maxRent}
              onChange={(event) =>
                setMaxRent(event.target.value)
              }
            />
          </div>
        </div>

        {invalidRentRange && (
          <p className="filter-error">
            Minimum rent cannot be greater than maximum rent.
          </p>
        )}

        <button
          type="button"
          className="clear-filters-button"
          onClick={clearFilters}
        >
          Clear All Filters
        </button>
      </section>

      {/* Property results */}
      <section className="property-results">
        <div className="results-heading">
          <h2>Available Properties</h2>

          <p>
            {invalidRentRange
              ? 0
              : filteredProperties.length}{" "}
            properties found
          </p>
        </div>

        {filteredProperties.length > 0 && !invalidRentRange ? (
          <div className="property-grid">
            {filteredProperties.map((property) => (
              <article
                className="property-card"
                key={property.id}
              >
                <Link to={`/properties/${property.id}`}>
                  <img
                    src={
                      property.image ||
                      "https://placehold.co/600x400?text=Property"
                    }
                    alt={property.title || "Rental property"}
                  />
                </Link>

                <div className="property-content">
                  <div className="property-heading">
                    <span>{property.type}</span>

                    {property.verified && (
                      <span className="verified">
                        ✓ Verified
                      </span>
                    )}
                  </div>

                  <h3>{property.title}</h3>

                  <p>
                    {property.location}
                    {property.county
                      ? `, ${property.county}`
                      : ""}
                  </p>

                  <div className="property-bottom">
                    <h3>
                      KSh{" "}
                      {Number(property.price).toLocaleString("en-KE")}
                      <small> / month</small>
                    </h3>

                    <Link
                      to={`/properties/${property.id}`}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-properties">
            <h3>No properties found</h3>

            <p>
              Try changing your search or adjusting your rental
              budget.
            </p>

            <button
              type="button"
              onClick={clearFilters}
            >
              Reset Search
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Properties;
