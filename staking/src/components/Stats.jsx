export default function Stats() {
  return (
    <div className="grid grid-cols-3 gap-4 mt-8 text-white">
      <div className="p-4 bg-[#1a1333] rounded-xl text-center">
        <h3 className="text-xl font-bold">12%</h3>
        <p className="text-gray-400 text-sm">APY</p>
      </div>
      <div className="p-4 bg-[#1a1333] rounded-xl text-center">
        <h3 className="text-xl font-bold">5,230</h3>
        <p className="text-gray-400 text-sm">Stakers</p>
      </div>
      <div className="p-4 bg-[#1a1333] rounded-xl text-center">
        <h3 className="text-xl font-bold">2.4M</h3>
        <p className="text-gray-400 text-sm">ENSR Locked</p>
      </div>
    </div>
  );
}
