export default function Loader() {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="h-5 w-5 border-2 border-gray-300 border-t-gray-700 rounded-full animate-spin"></div>
      <span className="ml-2 text-sm text-gray-500">Updating rates…</span>
    </div>
  );
}
