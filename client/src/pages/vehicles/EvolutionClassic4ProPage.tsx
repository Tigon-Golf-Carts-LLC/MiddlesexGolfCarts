import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionClassic4ProImage from "@assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg";

export default function EvolutionClassic4ProPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION CLASSIC 4 PRO"
      brand="EVOLUTION"
      series="CLASSIC"
      price="$6,995"
      image={evolutionClassic4ProImage}
      seoTitle="EVOLUTION Classic 4 Pro - Professional 4-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Classic 4 Pro electric golf cart in Middlesex County, NJ. Professional-grade 4-passenger vehicle with enhanced features and family seating."
      seoKeywords="EVOLUTION Classic 4 Pro, professional golf cart, 4-passenger, Middlesex County, New Jersey, family"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-classic-4-pro"
      seats="4"
      range="25 miles"
      topSpeed="18 mph"
      driveType="2x4"
      features={[
        "4-Passenger Seating",
        "Professional Grade",
        "Enhanced Performance",
        "Family Friendly",
        "Premium Materials",
        "Advanced Electronics",
        "Professional Styling",
        "Quality Construction"
      ]}
      description="Professional-grade 4-passenger vehicle with enhanced features for families. The EVOLUTION Classic 4 Pro combines professional quality with family-friendly seating for Middlesex County adventures."
      tigoUrl="https://tigongolfcarts.com/evolution/classic/4-pro/"
    />
  );
}