import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionClassic2ProImage from "@assets/EVOLUTIONCLASSIC2PRO_1751893115779_1753135231314.jpg";

export default function EvolutionClassic2ProPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION CLASSIC 2 PRO"
      brand="EVOLUTION"
      series="CLASSIC"
      price="$6,995"
      image={evolutionClassic2ProImage}
      seoTitle="EVOLUTION Classic 2 Pro - Professional 2-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Classic 2 Pro electric golf cart in Middlesex County, NJ. Professional-grade 2-passenger vehicle with enhanced features and performance."
      seoKeywords="EVOLUTION Classic 2 Pro, professional golf cart, 2-passenger, Middlesex County, New Jersey, enhanced"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-classic-2-pro"
      seats="2"
      range="25 miles"
      topSpeed="18 mph"
      driveType="2x4"
      features={[
        "Professional Grade",
        "Enhanced Performance",
        "Premium Materials",
        "Improved Suspension",
        "Advanced Electronics",
        "Professional Styling",
        "Extended Warranty",
        "Quality Construction"
      ]}
      description="Professional-grade upgrade with enhanced features and performance. The EVOLUTION Classic 2 Pro delivers superior quality and reliability for discerning Middlesex County customers."
      tigoUrl="https://tigongolfcarts.com/evolution/classic/2-pro/"
    />
  );
}