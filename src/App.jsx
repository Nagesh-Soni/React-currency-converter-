import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MdSwapCalls } from "react-icons/md";

import InputBox from "./components/InputBox";
import Loader from "./components/Loader";
import useCurrencyInfo from "./customHooks/useCurrencyInfo";
import useCurrencyFlags from "./customHooks/useCurrencyFlags";
import useDebounce from "./customHooks/useDebounce";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);

  const debouncedAmount = useDebounce(amount, 400);

  const {
    data: currencyInfo,
    loading: ratesLoading,
    error: ratesError,
  } = useCurrencyInfo(from);

  const {
    currencyFlags,
    loading: flagsLoading,
  } = useCurrencyFlags();

  const options = Object.keys(currencyInfo || {});

  useEffect(() => {
    if (!currencyInfo || !currencyInfo[to]) {
      setConvertedAmount(0);
      return;
    }

    const result = Number(debouncedAmount || 0) * currencyInfo[to];
    setConvertedAmount(result.toFixed(2));
  }, [debouncedAmount, to, currencyInfo]);

  const swap = () => {
    if (isSwapping) return;

    setIsSwapping(true);

    setFrom((prevFrom) => {
      setTo(prevFrom);
      return to;
    });

    setTimeout(() => {
      setIsSwapping(false);
    }, 250);
  };

  const isLoading = ratesLoading || flagsLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-50 to-slate-200 flex items-center justify-center p-4">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-6"
      >
        <h1 className="text-2xl font-bold text-center mb-6">
          Currency Converter
        </h1>

        {ratesError && (
          <div className="mb-4 rounded-lg bg-red-100 border border-red-300 p-3 text-sm text-red-600">
            {ratesError}
          </div>
        )}

        {isLoading && options.length === 0 ? (
          <Loader text="Loading currencies..." />
        ) : (
          <>
            <motion.div
              animate={{
                opacity: isSwapping ? 0 : 1,
              }}
            >
              <InputBox
                label="From"
                amount={amount}
                onAmountChange={setAmount}
                currencyOptions={options}
                selectCurrency={from}
                onCurrencyChange={setFrom}
                currencyFlags={currencyFlags}
                amountDisable={false}
                currencyDisable={false}
              />
            </motion.div>

            <div className="flex justify-center my-5">

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9, rotate: 180 }}
                onClick={swap}
                disabled={isSwapping}
                className="rounded-full bg-blue-600 text-white p-3 shadow-lg hover:bg-blue-700 transition"
              >
                <MdSwapCalls size={22} />
              </motion.button>

            </div>

            <motion.div
              animate={{
                opacity: isSwapping ? 0 : 1,
              }}
            >
              <InputBox
                label="To"
                amount={convertedAmount}
                amountDisable
                currencyOptions={options}
                selectCurrency={to}
                onCurrencyChange={setTo}
                currencyDisable={false}
                currencyFlags={currencyFlags}
              />
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default App;