import useCurrencyInfo from "./customHooks/Cusmtom.js";
import InputBox from "./components/InputBox.jsx";
import useDebounce from "./customHooks/useDebounce.js";
import { useState, useEffect } from "react";
import { MdSwapCalls } from "react-icons/md";
import { motion } from "framer-motion";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertAmount, setConvertAmount] = useState("");
  const [isSwapping, setIsSwapping] = useState(false);

  const debouncedAmount = useDebounce(amount, 400);
  const { data: currencyInfo } = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  // Auto convert (logic only, no animation)
  useEffect(() => {
    if (currencyInfo[to] && debouncedAmount !== "") {
      setConvertAmount((Number(debouncedAmount) * currencyInfo[to]).toFixed(2));
    } else {
      setConvertAmount("");
    }
  }, [debouncedAmount, from, to, currencyInfo]);

  // Fade-only swap
  const swap = () => {
    if (isSwapping) return;

    setIsSwapping(true);

    setTimeout(() => {
      setFrom(to);
      setTo(from);
      setIsSwapping(false);
    }, 200); // fade duration
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-6"
      >
        <h1 className="text-lg font-semibold text-gray-800 mb-4">
          Currency Converter
        </h1>

        <div className="space-y-4">
          {/* FROM */}
          <motion.div
            animate={{ opacity: isSwapping ? 0 : 1 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <InputBox
              label="From"
              amount={amount}
              currencyOptons={options}
              selectCurrency={from}
              onCurrencyChange={setFrom}
              onAmountChange={setAmount}
              disabled={isSwapping}
            />
          </motion.div>

          {/* SWAP */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={swap}
              disabled={isSwapping}
              className="p-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
              <MdSwapCalls size={18} />
            </button>
          </div>

          {/* TO */}
          <motion.div
            animate={{ opacity: isSwapping ? 0 : 1 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <InputBox
              label="To"
              amount={convertAmount}
              currencyOptons={options}
              selectCurrency={to}
              disabled
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default App;
