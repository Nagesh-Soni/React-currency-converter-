import { useEffect, useState } from "react";

const currencyCountryMap = {
  usd: "US",
  inr: "IN",
  eur: "EU", // handled separately
  gbp: "GB",
  aud: "AU",
  cad: "CA",
  chf: "CH",
  cny: "CN",
  jpy: "JP",
  nzd: "NZ",
  sgd: "SG",
  hkd: "HK",
  sek: "SE",
  nok: "NO",
  dkk: "DK",
  zar: "ZA",
  aed: "AE",
  sar: "SA",
  qar: "QA",
  rub: "RU",
  krw: "KR",
  brl: "BR",
  mxn: "MX",
  thb: "TH",
  idr: "ID",
  myr: "MY",
  php: "PH",
  pkr: "PK",
  bdt: "BD",
  lkr: "LK",
  npr: "NP",
};

export default function useCurrencyFlags() {
  const [currencyFlags, setCurrencyFlags] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFlags = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=cca2,flags,name",
          {
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error("Unable to fetch country flags.");
        }

        const countries = await response.json();

        // Convert array to object for O(1) lookup
        const countryMap = {};

        countries.forEach((country) => {
          countryMap[country.cca2] = country.flags.png;
        });

        const flags = {};

        Object.entries(currencyCountryMap).forEach(([currency, code]) => {
          flags[currency] = {
            countryCode: code,

            image:
              code === "EU"
                ? "https://flagcdn.com/eu.svg"
                : countryMap[code] ||
                  `https://flagcdn.com/48x36/${code.toLowerCase()}.png`,
          };
        });

        setCurrencyFlags(flags);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFlags();

    return () => controller.abort();
  }, []);

  return {
    currencyFlags,
    loading,
    error,
  };
}