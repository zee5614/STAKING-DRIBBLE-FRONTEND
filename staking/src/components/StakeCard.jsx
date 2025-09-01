import { useState } from "react";
import { motion } from "framer-motion";

export default function StakeCard() {
  const [balance, setBalance] = useState(245);  // user balance
  const [amount, setAmount] = useState("");     // stake amount
  const [staked, setStaked] = useState(0);      // total staked

  const handleStake = () => {
    if (!amount || amount <= 0) {
      alert("Enter a valid amount to stake!");
      return;
    }
    if (amount > balance) {
      alert("Insufficient balance!");
      return;
    }
    setBalance(balance - amount);
    setStaked(staked + Number(amount));
    setAmount("");
    alert(`You staked ${amount} ENSR 🎉`);
  };

  return (
    <div className="bg-[#1A1230] text-white p-6 rounded-2xl w-80">
      <h2 className="text-lg font-semibold mb-2">Stake Your ENSR</h2>

      <div className="flex justify-between text-sm mb-2">
        <span>Balance</span>
        <span>{balance} ENSR</span>
      </div>

      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        className="w-full p-2 rounded-md bg-[#0F0A1F] text-white border border-gray-700 mb-4"
        placeholder="Enter amount"
      />

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStake}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-medium"
      >
        Stake Now
      </motion.button>

      <div className="grid grid-cols-3 gap-4 mt-6 text-center">
        <div>
          <p className="text-lg font-bold">12%</p>
          <p className="text-xs text-gray-400">APY</p>
        </div>
        <div>
          <p className="text-lg font-bold">5,230</p>
          <p className="text-xs text-gray-400">Stakers</p>
        </div>
        <div>
          <p className="text-lg font-bold">2.4M</p>
          <p className="text-xs text-gray-400">ENSR Locked</p>
        </div>
      </div>
    </div>
  );
}
