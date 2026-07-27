import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) return;

    const controller = new AbortController();

    const fetchCurrency = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency.toLowerCase()}.json`,
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch exchange rates.");
        }

        const result = await response.json();

        setData(result[currency.toLowerCase()] || {});
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setData({});
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCurrency();

    return () => controller.abort();
  }, [currency]);

  return {
    data,
    loading,
    error,
  };
}

export default useCurrencyInfo;