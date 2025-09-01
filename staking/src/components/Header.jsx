import TokenIcons from "./TokenIcons";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-6 bg-[#0f0b20]">
      <h1 className="text-xl font-bold text-white">Ensr Staking</h1>
      <TokenIcons />
      <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white hover:scale-105 transition">
        Connect Wallet
      </button>
    </header>
  );
}
