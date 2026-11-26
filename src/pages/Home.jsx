import { Link } from "react-router-dom";
import { Search, MapPin } from "lucide-react";

import { usePropertyContext } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";

function Home() {
  const { properties, loading } = usePropertyContext();

  return (
    <div className="home-page">
      <section className="hero">
        <p className="eyebrow">YOUR NEXT HOME STARTS HERE</p>

        <h1>
          Find a place to call <span>home.</span>
        </h1>

        <p>
          Discover bedsitters, studios and apartments
          across Kenya without unnecessary house-hunting trips.
        </p>

        <form className="hero-search" action="/properties">
          <MapPin />

          <input
            name="location"
            placeholder="Where do you want to live?"
          />

          <button type="submit">
            <Search size={18} /> Search Houses
          </button>
        </form>

        <Link to="/add-property">
          Are you a landlord? List your property
        </Link>
      </section>

      <section className="featured">
        <h2>Featured Properties</h2>

        <p>Explore some of the available rental homes.</p>

        {loading ? (
          <p>Loading properties...</p>
        ) : (
          <div className="property-grid">
            {properties.slice(0, 3).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;