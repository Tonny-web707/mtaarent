import { createContext, useContext } from "react";
import useProperties from "../hooks/useProperties";

const PropertyContext = createContext(null);

export function PropertyProvider({ children }) {
  const propertyData = useProperties();

  return (
    <PropertyContext.Provider value={propertyData}>
      {children}
    </PropertyContext.Provider>
  );
}

export function usePropertyContext() {
  const context = useContext(PropertyContext);

  if (!context) {
    throw new Error(
      "usePropertyContext must be used inside PropertyProvider"
    );
  }

  return context;
}