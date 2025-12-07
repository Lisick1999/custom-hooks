import { useState, useEffect, useCallback } from "react";

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(
    async (fetchOptions = {}) => {
      setIsLoading(true);
      setError(null);

      try {
        // Формируем полный URL с параметрами
        const fullUrl = new URL(url);

        // Добавляем параметры запроса
        if (fetchOptions.params) {
          Object.entries(fetchOptions.params).forEach(([key, value]) => {
            fullUrl.searchParams.append(key, value);
          });
        }

        const response = await fetch(fullUrl.toString(), {
          ...options,
          ...fetchOptions,
          headers: {
            "Content-Type": "application/json",
            ...options.headers,
            ...fetchOptions.headers,
          },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [url, JSON.stringify(options)]
  );

  // Первоначальный запрос при монтировании
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(
    (newOptions = {}) => {
      return fetchData(newOptions);
    },
    [fetchData]
  );

  return { data, isLoading, error, refetch };
};
