import { useParams, useNavigate } from "react-router-dom";

import PropertyForm from "../components/PropertyForm";
import { usePropertyContext } from "../context/PropertyContext";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    properties,
    loading,
    editExistingProperty,
  } = usePropertyContext();

  if (loading) {
    return <p>Loading property...</p>;
  }

  const property = properties.find(
    (item) => String(item.id) === String(id)
  );

  if (!property) {
    return <p>Property not found.</p>;
  }

  async function handleUpdate(updatedProperty) {
    try {
      await editExistingProperty(id, updatedProperty);

      alert("Property successfully updated!");

      navigate(`/properties/${id}`);
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <section className="form-page">
      <h1>Edit Property</h1>

      <PropertyForm
        initialData={property}
        onSubmit={handleUpdate}
        buttonText="Save Changes"
      />
    </section>
  );
}

export default EditProperty;