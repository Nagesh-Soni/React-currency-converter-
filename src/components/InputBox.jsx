import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  currencyFlags = {},
  className = "",
}) {
  const amountId = useId();

  const currentFlag = currencyFlags[selectCurrency];

  return (
    <div className={`bg-white p-4 rounded-xl flex ${className}`}>
      {/* Amount */}
      <div className="w-1/2">
        <label
          htmlFor={amountId}
          className="block text-gray-500 mb-2"
        >
          {label}
        </label>

        <input
          id={amountId}
          type="number"
          value={amount}
          disabled={amountDisable}
          placeholder="Amount"
          onChange={(e) =>
            onAmountChange &&
            onAmountChange(Number(e.target.value))
          }
          className="w-full outline-none bg-transparent text-lg"
        />
      </div>

      {/* Currency */}
      <div className="w-1/2 flex flex-col items-end">
        <p className="text-gray-500 mb-2">
          Currency
        </p>

        <div className="flex items-center gap-2">

          {/* Flag Image */}
          {currentFlag && (
            <img
              src={currentFlag.image}
              alt={selectCurrency}
              className="w-8 h-6 rounded border"
            />
          )}

          {/* Dropdown */}
          <select
            value={selectCurrency}
            disabled={currencyDisable}
            onChange={(e) =>
              onCurrencyChange &&
              onCurrencyChange(e.target.value)
            }
            className="bg-gray-100 rounded-lg px-3 py-2 outline-none cursor-pointer"
          >
            {currencyOptions.map((currency) => (
              <option
                key={currency}
                value={currency}
              >
                {currency.toUpperCase()}
              </option>
            ))}
          </select>

        </div>

        {/* Country Code */}
        {currentFlag && (
          <span className="text-xs text-gray-500 mt-1">
            {currentFlag.countryCode}
          </span>
        )}
      </div>
    </div>
  );
}

export default InputBox;