
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  MapPin,
  Building2,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  Home as HomeIcon,
} from "lucide-react";

import { usePropertyContext } from "../context/PropertyContext";
import PropertyCard from "../components/PropertyCard";

function Home() {
  const { properties, loading, error } = usePropertyContext();
  const navigate = useNavigate();

  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [maxRent, setMaxRent] = useState("");

  function handleSearch(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (propertyType !== "All") {
      params.set("type", propertyType);
    }

    if (maxRent !== "") {
      params.set("maxRent", maxRent);
    }

    navigate(`/properties?${params.toString()}`);
  }

  const featuredProperties = properties.slice(0, 3);

  return (
    <div className="home-page">

      {/* PREMIUM HERO */}
      <section className="premium-hero">
        <img
          className="premium-hero-image"
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2200&q=85"
          alt="Beautiful modern residential home"
          fetchPriority="high"
        />

        <div className="premium-hero-overlay" />

        <div className="premium-hero-content">
          <span className="premium-eyebrow">
            <span className="eyebrow-line" />
            FIND YOUR PLACE IN KENYA
            <span className="eyebrow-line" />
          </span>

          <h1>
            A better place
            <br />
            to call <span>home.</span>
          </h1>

          <p className="premium-hero-description">
            Discover beautiful bedsitters, studios and apartments.
            Your next home is closer than you think.
          </p>

          {/* PROPERTY SEARCH */}
          <form
            className="premium-search"
            onSubmit={handleSearch}
          >
            <div className="premium-search-field location-field">
              <MapPin size={21} />

              <div>
                <label htmlFor="home-location">
                  Location
                </label>

                <input
                  id="home-location"
                  type="search"
                  placeholder="Where do you want to live?"
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
                />
              </div>
            </div>

            <div className="premium-search-field">
              <Building2 size={21} />

              <div>
                <label htmlFor="home-property-type">
                  Property type
                </label>

                <select
                  id="home-property-type"
                  value={propertyType}
                  onChange={(event) =>
                    setPropertyType(event.target.value)
                  }
                >
                  <option value="All">All properties</option>
                  <option value="Bedsitter">Bedsitter</option>
                  <option value="Studio">Studio</option>
                  <option value="Apartment">Apartment</option>
                </select>
              </div>
            </div>

            <div className="premium-search-field">
              <KeyRound size={21} />

              <div>
                <label htmlFor="home-budget">
                  Maximum monthly rent
                </label>

                <select
                  id="home-budget"
                  value={maxRent}
                  onChange={(event) =>
                    setMaxRent(event.target.value)
                  }
                >
                  <option value="">Any budget</option>
                  <option value="5000">Up to KSh 5,000</option>
                  <option value="10000">Up to KSh 10,000</option>
                  <option value="15000">Up to KSh 15,000</option>
                  <option value="20000">Up to KSh 20,000</option>
                  <option value="30000">Up to KSh 30,000</option>
                  <option value="50000">Up to KSh 50,000</option>
                </select>
              </div>
            </div>

            <button type="submit" className="premium-search-button">
              <Search size={19} />
              Find a Home
            </button>
          </form>

          <div className="premium-hero-footer">
            <span>
              <ShieldCheck size={17} />
              Discover available rental listings
            </span>

            <Link to="/add-property">
              Are you a landlord? List your property
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST AND INTRODUCTION */}
      <section className="home-intro">
        <div>
          <span className="section-eyebrow">
            THE MTAARENT EXPERIENCE
          </span>

          <h2>
            Finding your next home,
            <br />
            <span>made simpler.</span>
          </h2>

          <p>
            Explore rental options, compare prices and discover
            places that match your lifestyle and budget.
          </p>
        </div>

        <div className="home-benefits">
          <article className="benefit-item">
            <div className="benefit-icon">
              <Search size={23} />
            </div>
            <h3>Easy discovery</h3>
            <p>Search rental homes by location and budget.</p>
          </article>

          <article className="benefit-item">
            <div className="benefit-icon">
              <Building2 size={23} />
            </div>
            <h3>More choices</h3>
            <p>Explore bedsitters, studios and apartments.</p>
          </article>

          <article className="benefit-item">
            <div className="benefit-icon">
              <ShieldCheck size={23} />
            </div>
            <h3>Property insights</h3>
            <p>View listing details before making enquiries.</p>
          </article>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="featured premium-featured">
        <div className="featured-heading">
          <div>
            <span className="section-eyebrow">
              EXPLORE RENTAL HOMES
            </span>

            <h2>Featured properties</h2>

            <p>
              Explore rental properties that could become
              your next home.
            </p>
          </div>

          <Link to="/properties" className="view-all-link">
            Explore all properties
            <ArrowRight size={18} />
          </Link>
        </div>

        {loading ? (
          <p className="loading-message">
            Finding beautiful homes for you...
          </p>
        ) : error ? (
          <div className="no-properties">
            <h3>Unable to load properties</h3>
            <p>{error}</p>
          </div>
        ) : featuredProperties.length > 0 ? (
          <div className="property-grid">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}
          </div>
        ) : (
          <div className="home-empty-state">
            <HomeIcon size={35} />
            <h3>Your next home could be listed here.</h3>
            <p>
              There are no rental listings to feature yet.
              Check back soon or explore available properties.
            </p>

            <Link to="/properties">
              Browse properties
              <ArrowRight size={17} />
            </Link>
          </div>
        )}

        <div className="featured-bottom-link">
          <Link to="/properties">
            View all available rental properties
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* LANDLORD CALL TO ACTION */}
      <section className="landlord-cta">
        <div>
          <span className="section-eyebrow">
            FOR PROPERTY OWNERS
          </span>

          <h2>
            Have a property to rent?
          </h2>

          <p>
            Connect with people searching for their next home.
            Add your rental listing to MtaaRent.
          </p>
        </div>

        <Link to="/add-property">
          List your property
          <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
}

export default Home;
