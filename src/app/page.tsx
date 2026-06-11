import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import WhyNoisyQubits from "@/sections/WhyNoisyQubits";
import Exploring from "@/sections/Exploring";
import SignalBand from "@/sections/SignalBand";
import People from "@/sections/People";
import OpenSource from "@/sections/OpenSource";
import JoinTheNoise from "@/sections/JoinTheNoise";
import Footer from "@/sections/Footer";
import NoiseField from "@/components/NoiseField";
import NoiseTicker from "@/components/NoiseTicker";
import Veil from "@/components/Veil";
import ScatterEgg from "@/components/ScatterEgg";

export default function Home() {
  return (
    <>
      <div className="grain" />
      <NoiseField />
      <Veil />
      <ScatterEgg />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <WhyNoisyQubits />
        <Exploring />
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
