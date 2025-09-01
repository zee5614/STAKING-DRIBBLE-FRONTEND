// Option 1: Using gradient + text (custom tokens)
export default function TokenIcons() {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xl font-bold">
        ₿
      </div>
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white text-xl font-bold">
        A
      </div>
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-gray-700 to-gray-900 text-white text-xl font-bold">
        ⬇
      </div>
    </div>
  );
}
