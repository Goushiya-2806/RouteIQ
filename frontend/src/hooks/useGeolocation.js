import { useEffect, useState } from 'react'

/** Watches the device position (used by the driver app). Returns { position, error }. */
export default function useGeolocation() {
  const [position, setPosition] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported on this device')
      return undefined
    }
    const id = navigator.geolocation.watchPosition(
      (p) => setPosition({ lat: p.coords.latitude, lng: p.coords.longitude, speed: p.coords.speed }),
      (e) => setError(e.message),
      { enableHighAccuracy: true, maximumAge: 5000 }
    )
    return () => navigator.geolocation.clearWatch(id)
  }, [])

  return { position, error }
}
