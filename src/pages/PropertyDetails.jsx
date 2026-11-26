
import { useParams, Link } from "react-router-dom";

import { usePropertyContext } from "../context/PropertyContext";
import PropertyMap from "../components/PropertyMap";

function PropertyDetails() {
  const { id } = useParams();

  const { properties, loading, error } = usePropertyContext();

  if (loading) {
    return <p className="loading-message">Loading property details...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  const property = properties.find(
    (item) => String(item.id) === String(id)
  );

  if (!property) {
    return (
      <section className="property-details">
        <h2>Property Not Found</h2>
        <p>Sorry, this property could not be found.</p>
        <Link to="/properties">Back to Properties</Link>
      </section>
    );
  }

  return (
    <main className="property-details">
      <Link to="/properties" className="back-link">
        &larr; Back to Properties
      </Link>

      <div className="details-header">
        <div>
          <h1>{property.title}</h1>
          <p>{property.location}, {property.county}</p>
        </div>

        {property.verified && (
          <span className="verified">
            ✓ Verified Listing
          </span>
        )}
      </div>

      <div className="details-image">
        <img
          src={property.image}
          alt={property.title}
        />
      </div>

      <div className="details-content">
        <section className="details-information">
          <h2>Property Information</h2>

          <h3 className="property-price">
            KSh {Number(property.price).toLocaleString("en-KE")}
            <small> / month</small>
          </h3>

          <p>
            <strong>Property Type:</strong> {property.type}
          </p>

          <p>
            <strong>Bedrooms:</strong> {property.bedrooms}
          </p>

          <p>
            <strong>Bathrooms:</strong> {property.bathrooms}
          </p>

          <h2>Description</h2>
          <p>{property.description}</p>

          {property.amenities?.length > 0 && (
            <>
              <h2>Amenities</h2>

              <ul>
                {property.amenities.map((amenity, index) => (
                  <li key={index}>{amenity}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <aside className="landlord-information">
          <h2>Landlord Information</h2>

          <p>
            <strong>Name:</strong> {property.landlord}
          </p>

          <p>
            <strong>Phone:</strong> {property.phone}
          </p>

          <a
            href={`tel:${property.phone}`}
            className="contact-button"
          >
            Contact Landlord
          </a>
        </aside>
      </div>

      {/* Property location map */}
      <section className="location-section">
        <h2>Property Location</h2>

        <p>
          Explore the approximate location of this property on the map.
        </p>

        <PropertyMap property={property} />
      </section>

      <div className="property-actions">
        <Link
          to={`/properties/${property.id}/edit`}
          className="edit-button"
        >
          Edit Property
        </Link>

        <Link
          to={`/report/${property.id}`}
          className="report-button"
        >
          Report Suspicious Listing
        </Link>
      </div>
    </main>
  );
}

export default PropertyDetails;
