// useCatalogoProductos.js
import { useEffect, useState } from "react";

const API_URL =
  "https://script.google.com/macros/s/AKfycbwW389b64mLnR9yfYRlnewAhfVjf3cdtexrKRV9yQPCCoFgxHBDAuw10-XK39xDb6jZ/exec";

export function useCatalogoProductos() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCatalogo = async () => {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Error HTTP " + res.status);

        const data = await res.json();
        setProductos(data.items || []);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el catálogo.");
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogo();
  }, []);

  return { productos, loading, error };
}
