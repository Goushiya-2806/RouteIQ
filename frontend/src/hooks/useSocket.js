import { useEffect, useRef } from 'react'
import { Client } from '@stomp/stompjs'

/**
 * Subscribes to a STOMP topic on the Spring Boot backend (/ws).
 * Example: useSocket('/topic/driver-location', (msg) => console.log(msg))
 */
export default function useSocket(topic, onMessage) {
  const handlerRef = useRef(onMessage)
  handlerRef.current = onMessage

  useEffect(() => {
    const apiBase = import.meta.env.VITE_API_URL || window.location.origin
    const client = new Client({
      brokerURL: apiBase.replace(/^http/, 'ws') + '/ws',
      reconnectDelay: 3000,
      onConnect: () => {
        client.subscribe(topic, (frame) => {
          try {
            handlerRef.current(JSON.parse(frame.body))
          } catch {
            handlerRef.current(frame.body)
          }
        })
      },
    })
    client.activate()
    return () => {
      client.deactivate()
    }
  }, [topic])
}
