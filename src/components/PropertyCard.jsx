import { Link } from "react-router-dom";
import { MapPin, BedDouble, Bath } from "lucide-react";

function PropertyCard({ property }) {
  return (
    <article className="property-card">
      <img
        src={property.image}
        alt={property.title}
      />

      <div className="property-content">
        <div className="property-heading">
          <span>{property.type}</span>

          {property.verified && (
            <span className="verified">✓ Verified</span>
          )}
        </div>

        <h3>{property.title}</h3>

        <p className="location">
          <MapPin size={16} />
          {property.location}
        </p>

        <div className="property-features">
          <span><BedDouble size={16} /> {property.bedrooms} Bedroom</span>
          <span><Bath size={16} /> {property.bathrooms} Bath</span>
        </div>

        <div className="property-bottom">
          <h3>
            KSh {Number(property.price).toLocaleString("en-KE")}
            <small>/month</small>
          </h3>

          <Link to={`/properties/${property.id}`}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;