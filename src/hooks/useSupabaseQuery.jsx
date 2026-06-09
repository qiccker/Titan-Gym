import { useState, useEffect, useCallback } from "react";

/**
 * Lightweight data-fetching hook for Supabase queries.
 * @param {Function} queryFn — async function that returns data
 * @param {Array} deps — dependency array to trigger refetch
 * @returns {{ data: any, loading: boolean, error: Error|null, refetch: Function }}
 */
export function useSupabaseQuery(queryFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await queryFn();
      setData(result);
    } catch (err) {
      console.error("Supabase query error:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

export default useSupabaseQuery;
