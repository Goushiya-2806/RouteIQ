import { create } from 'zustand'

// Small client-side store for live data pushed over WebSocket.
const useAppStore = create((set) => ({
  driverLocations: {},
  setDriverLocation: (driverId, loc) =>
    set((s) => ({ driverLocations: { ...s.driverLocations, [driverId]: loc } })),
}))

export default useAppStore
