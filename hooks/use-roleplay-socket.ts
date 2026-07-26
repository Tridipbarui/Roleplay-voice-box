"use client";

import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import type { ConnectionStatus } from "@/store";
import type { RoleplaySocketMessage, RoleplaySocketOutboundMessage } from "@/types";
import { getRoleplaySocketUrl } from "@/services/api";

const BASE_RECONNECT_DELAY_MS = 1000;
const MAX_RECONNECT_DELAY_MS = 10_000;

interface UseRoleplaySocketOptions {
  /** Connects once set, disconnects (and cancels any pending reconnect)
   * when set back to null — e.g. when the call ends. */
  sessionId: string | null;
  onMessage: (message: RoleplaySocketMessage) => void;
}

interface UseRoleplaySocketResult {
  connectionStatus: ConnectionStatus;
  /** Sends a message to the server over the live socket; a no-op if the
   * socket isn't currently open (e.g. mid-reconnect). */
  send: (message: RoleplaySocketOutboundMessage) => void;
}

/** Owns the live WebSocket connection to one roleplay session (see
 * app.api.websockets.roleplay_socket on the backend): connects, replies to
 * heartbeats, reconnects with backoff on an unexpected close, and exposes
 * send() so callers (see CallScreen) can forward the rep's transcribed
 * speech to the server.
 */
export function useRoleplaySocket({
  sessionId,
  onMessage,
}: UseRoleplaySocketOptions): UseRoleplaySocketResult {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("disconnected");
  const socketRef = useRef<WebSocket | null>(null);

  // useEffectEvent gives the socket handlers below the always-current
  // onMessage without needing to list it as an effect dependency (which
  // would otherwise reconnect the socket every time the caller passes a
  // new inline callback).
  const handleMessage = useEffectEvent((message: RoleplaySocketMessage) => {
    onMessage(message);
  });

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;
    let socket: WebSocket | null = null;
    let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;
    let reconnectAttempt = 0;

    const connect = () => {
      if (cancelled) return;
      setConnectionStatus(reconnectAttempt === 0 ? "connecting" : "reconnecting");

      socket = new WebSocket(getRoleplaySocketUrl(sessionId));
      socketRef.current = socket;

      socket.onopen = () => {
        reconnectAttempt = 0;
        setConnectionStatus("connected");
      };

      socket.onmessage = (event) => {
        let message: RoleplaySocketMessage;
        try {
          message = JSON.parse(event.data as string) as RoleplaySocketMessage;
        } catch {
          return; // malformed frame — ignore rather than crash the call
        }
        if (message.type === "heartbeat") {
          socket?.send(JSON.stringify({ type: "heartbeat_ack" }));
        }
        handleMessage(message);
      };

      socket.onclose = () => {
        socketRef.current = null;
        if (cancelled) return;
        setConnectionStatus("disconnected");
        const delay = Math.min(
          BASE_RECONNECT_DELAY_MS * 2 ** reconnectAttempt,
          MAX_RECONNECT_DELAY_MS,
        );
        reconnectAttempt += 1;
        reconnectTimeout = setTimeout(connect, delay);
      };

      socket.onerror = () => {
        socket?.close();
      };
    };

    connect();

    return () => {
      cancelled = true;
      if (reconnectTimeout) clearTimeout(reconnectTimeout);
      socket?.close();
      socketRef.current = null;
      setConnectionStatus("disconnected");
    };
  }, [sessionId]);

  const send = useCallback((message: RoleplaySocketOutboundMessage) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(message));
    }
  }, []);

  return { connectionStatus, send };
}
