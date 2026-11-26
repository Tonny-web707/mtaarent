import { useState, useId, useRef } from "react";

function PropertyForm({ initialData = {}, onSubmit, buttonText }) {
  const formId = useId();
  const titleRef = useRef(null);

  const [formData, setFormData] = useState({
    title: initialData.title || "",
    type: initialData.type || "Bedsitter",
    location: initialData.location || "",
    county: initialData.county || "",
    price: initialData.price || "",
    bedrooms: initialData.bedrooms || 1,
    bathrooms: initialData.bathrooms || 1,
    description: initialData.description || "",
    image: initialData.image || "",
    amenities: initialData.amenities?.join(", ") || "",
    landlord: initialData.landlord || "",
    phone: initialData.phone || "",
    verified: initialData.verified || false,
    available: initialData.available ?? true,
  });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const property = {
      ...formData,
      price: Number(formData.price),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      amenities: formData.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    await onSubmit(property);
  }

  return (
    <form onSubmit={handleSubmit} className="property-form">
      <div>
        <label htmlFor={`${formId}-title`}>Property Title</label>

        <input
          ref={titleRef}
          id={`${formId}-title`}
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Modern Bedsitter in Roysambu"
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-type`}>Property Type</label>

        <select
          id={`${formId}-type`}
          name="type"
          value={formData.type}
          onChange={handleChange}
        >
          <option>Bedsitter</option>
          <option>Studio</option>
          <option>Apartment</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-location`}>Location</label>

        <input
          id={`${formId}-location`}
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Kasarani, Nairobi"
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-county`}>County</label>

        <input
          id={`${formId}-county`}
          name="county"
          value={formData.county}
          onChange={handleChange}
          placeholder="e.g. Nairobi"
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-price`}>Monthly Rent (KSh)</label>

        <input
          id={`${formId}-price`}
          name="price"
          type="number"
          min="1"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-bedrooms`}>Bedrooms</label>

        <input
          id={`${formId}-bedrooms`}
          name="bedrooms"
          type="number"
          min="0"
          value={formData.bedrooms}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-bathrooms`}>Bathrooms</label>

        <input
          id={`${formId}-bathrooms`}
          name="bathrooms"
          type="number"
          min="1"
          value={formData.bathrooms}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor={`${formId}-description`}>Description</label>

        <textarea
          id={`${formId}-description`}
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-image`}>Image URL</label>

        <input
          id={`${formId}-image`}
          name="image"
          type="url"
          value={formData.image}
          onChange={handleChange}
          placeholder="Paste a property image URL"
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-amenities`}>
          Amenities (separate with commas)
        </label>

        <input
          id={`${formId}-amenities`}
          name="amenities"
          value={formData.amenities}
          onChange={handleChange}
          placeholder="Water, Parking, Security"
        />
      </div>

      <div>
        <label htmlFor={`${formId}-landlord`}>Landlord Name</label>

        <input
          id={`${formId}-landlord`}
          name="landlord"
          value={formData.landlord}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label htmlFor={`${formId}-phone`}>Phone Number</label>

        <input
          id={`${formId}-phone`}
          name="phone"
          type="tel"
          pattern="^(\+254|0)7\d{8}$"
          value={formData.phone}
          onChange={handleChange}
          placeholder="0712345678"
          required
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="verified"
            checked={formData.verified}
            onChange={handleChange}
          />
          Mark as verified
        </label>
      </div>

      <button type="submit">{buttonText}</button>
    </form>
  );
}

export default PropertyForm;