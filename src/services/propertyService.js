
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function getProperties() {
  const response = await fetch(`${API_URL}/properties`);

  if (!response.ok) {
    throw new Error("Failed to fetch properties");
  }

  return response.json();
}

export async function getProperty(id) {
  const response = await fetch(`${API_URL}/properties/${id}`);

  if (!response.ok) {
    throw new Error("Property not found");
  }

  return response.json();
}

export async function addProperty(property) {
  const response = await fetch(`${API_URL}/properties`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(property),
  });

  if (!response.ok) {
    throw new Error("Failed to add property");
  }

  return response.json();
}

export async function updateProperty(id, updates) {
  const response = await fetch(`${API_URL}/properties/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error("Failed to update property");
  }

  return response.json();
}

export async function deleteProperty(id) {
  const response = await fetch(`${API_URL}/properties/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete property");
  }

  return true;
}
