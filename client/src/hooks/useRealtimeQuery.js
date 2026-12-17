import { useEffect, useState, useCallback } from 'react';
import { io } from 'socket.io-client';
import { API_BASE } from '../lib/api';

const SOCKET_URL = API_BASE.replace(/\/api\/?$/, '');
let sharedSocket = null;

function getSocket() {
  if (!sharedSocket) {
    sharedSocket = io(SOCKET_URL, { transports: ['websocket', 'polling'] });
  }
  return sharedSocket;
}

export function useRealtimeQuery(endpoint, { enabled = true, role } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled));

  const refetch = useCallback(() => {
    if (!enabled || !endpoint) return;
    const token = localStorage.getItem('ultima_token');
    fetch(`${API_BASE}${endpoint}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [endpoint, enabled]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (!enabled) return;
    const socket = getSocket();
    if (role) socket.emit('join:role', role);

    const onUpdate = () => refetch();
    socket.on('data:updated', onUpdate);
    return () => {
      socket.off('data:updated', onUpdate);
    };
  }, [enabled, role, refetch]);

  return { data, loading, refetch };
}
