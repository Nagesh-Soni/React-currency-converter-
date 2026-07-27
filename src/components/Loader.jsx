export default function Loader({
  text = "Updating exchange rates...",
  size = "md",
}) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-[3px]",
    lg: "h-8 w-8 border-4",
  };

  return (
    <div className="flex items-center justify-center gap-3 py-4">
      <div
        className={`
          ${sizes[size]}
          rounded-full
          border-gray-300
          border-t-blue-600
          animate-spin
        `}
      />

      <span className="text-sm font-medium text-gray-600">
        {text}
      </span>
    </div>
  );
}