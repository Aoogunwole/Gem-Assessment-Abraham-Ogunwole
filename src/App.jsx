import HeroSection from "./components/HeroSection";
import NutritionSection from "./components/NutritionSection";
import BenefitsSection from "./components/BenefitsSection";

export default function App() {
  return (
    <div className="font-sans text-gray-800">
      <HeroSection />
      <NutritionSection />
      <BenefitsSection />
    </div>
  );
}