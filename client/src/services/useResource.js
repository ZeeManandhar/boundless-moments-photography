import { useEffect, useState } from 'react';
import { getPublicResource } from './api.js';

export default function useResource(resource) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    getPublicResource(resource)
      .then((data) => {
        if (active) {
          setItems(data);
          setError('');
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [resource]);

  return { items, loading, error };
}
