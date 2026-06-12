import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import WhyNoisyQubits from "@/sections/WhyNoisyQubits";
import Exploring from "@/sections/Exploring";
import Qubit from "@/sections/Qubit";
import SignalBand from "@/sections/SignalBand";
import People from "@/sections/People";
import OpenSource from "@/sections/OpenSource";
import JoinTheNoise from "@/sections/JoinTheNoise";
import Footer from "@/sections/Footer";
import NoiseField from "@/components/NoiseField";
import NoiseTicker from "@/components/NoiseTicker";
import Veil from "@/components/Veil";
import ScatterEgg from "@/components/ScatterEgg";
import Preloader from "@/components/Preloader";
import ProbeCursor from "@/components/ProbeCursor";
import SystemHud from "@/components/SystemHud";

export default function Home() {
  return (
    <>
      <Preloader />
      <ProbeCursor />
      <SystemHud />
      <div className="grain" />
      <NoiseField />
      <Veil />
      <ScatterEgg />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <WhyNoisyQubits />
        <Exploring />
        <Qubit />
        <SignalBand />
        <People />
        <NoiseTicker />
        <OpenSource />
        <JoinTheNoise />
      </main>
      <Footer />
    </>
  );
}
