import { useState, useEffect, useCallback } from "react";

import {
  getProperties,
  addProperty as createProperty,
  updateProperty as editProperty,
} from "../services/propertyService";

function useProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProperties = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProperties();

      setProperties(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const addNewProperty = async (property) => {
    const newProperty = await createProperty(property);

    setProperties((previous) => [...previous, newProperty]);

    return newProperty;
  };

  const editExistingProperty = async (id, updates) => {
    const updated = await editProperty(id, updates);

    setProperties((previous) =>
      previous.map((property) =>
        String(property.id) === String(id) ? updated : property
      )
    );

    return updated;
  };

  return {
    properties,
    loading,
    error,
    fetchProperties,
    addNewProperty,
    editExistingProperty,
  };
}

export default useProperties;