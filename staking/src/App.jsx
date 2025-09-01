import Header from "./components/Header.jsx";
import StakeCard from "./components/StakeCard";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0818] flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <StakeCard />
        <Stats />
      </main>
      <Footer />
    </div>
  );
}

