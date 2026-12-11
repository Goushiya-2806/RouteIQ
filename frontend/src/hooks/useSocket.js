import { useEffect, useRef } from 'react'
import { Client } from '@stomp/stompjs'
import { API_URL } from '../api/client.js'

/** Subscribes to a STOMP topic on the Spring Boot backend (/ws). */
export default function useSocket(topic, onMessage) {
  const handlerRef = useRef(onMessage)
  handlerRef.current = onMessage

  useEffect(() => {
    const base = (API_URL || window.location.origin).replace(/^http/, 'ws')
    const client = new Client({
      brokerURL: `${base}/ws`,
      reconnectDelay: 3000,
      onConnect: () => {
        client.subscribe(topic, (frame) => {
          try { handlerRef.current(JSON.parse(frame.body)) } catch { handlerRef.current(frame.body) }
        })
      },
    })
    client.activate()
    return () => { client.deactivate() }
  }, [topic])
}