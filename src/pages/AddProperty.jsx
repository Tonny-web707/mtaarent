import { useNavigate } from "react-router-dom";

import PropertyForm from "../components/PropertyForm";
import { usePropertyContext } from "../context/PropertyContext";

function AddProperty() {
  const navigate = useNavigate();

  const { addNewProperty } = usePropertyContext();

  async function handleAddProperty(property) {
    try {
      await addNewProperty(property);

      alert("Property successfully added!");

      navigate("/properties");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <section className="form-page">
      <h1>List Your Property</h1>

      <p>Share your rental property with potential tenants.</p>

      <PropertyForm
        onSubmit={handleAddProperty}
        buttonText="Publish Property"
      />
    </section>
  );
}

export default AddProperty;