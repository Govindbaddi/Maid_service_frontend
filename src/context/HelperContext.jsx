import React, { createContext, useState } from 'react';

export const HelperContext = createContext(null);

export function HelperProvider({ children }) {
  const [helpers, setHelpers] = useState([]);
  return (
    <HelperContext.Provider value={{ helpers, setHelpers }}>
      {children}
    </HelperContext.Provider>
  );
}
