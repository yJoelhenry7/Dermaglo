import { createContext, useContext } from 'react';

// Read once at startup from the .env file.
// Change VITE_BOOKING_MODE in .env and restart the dev server to toggle.
const bookingOnly = import.meta.env.VITE_BOOKING_MODE === 'true';

const NavigationContext = createContext({ bookingOnly });

export function NavigationProvider({ children }) {
  return (
    <NavigationContext.Provider value={{ bookingOnly }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
