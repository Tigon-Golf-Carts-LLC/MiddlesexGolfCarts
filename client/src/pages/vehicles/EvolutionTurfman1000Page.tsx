import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionTurfman1000Image from "@assets/EVOLUTIONTURFMAN1000_1751893159006_1753135437836.jpg";

export default function EvolutionTurfman1000Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION TURFMAN 1000"
      brand="EVOLUTION"
      series="TURFMAN"
      price="$9,995"
      image={evolutionTurfman1000Image}
      seoTitle="EVOLUTION Turfman 1000 - Commercial Grade Utility Vehicle | Waretown Golf Carts"
      seoDescription="Discover the EVOLUTION Turfman 1000 electric utility vehicle in Waretown, NJ. Commercial-grade work vehicle for professional turf management and utility operations."
      seoKeywords="EVOLUTION Turfman 1000, commercial grade utility vehicle, professional turf management, Waretown, New Jersey, commercial"
      canonicalUrl="https://WaretownGolfCarts.com/vehicles/evolution-turfman-1000"
      seats="2"
      range="35 miles"
      topSpeed="20 mph"
      driveType="4x4"
      features={[
        "Commercial Grade",
        "Professional Operations",
        "Advanced Utility Platform",
        "Maximum Capability",
        "Extended Range",
        "Heavy-Duty Performance",
        "Professional Grade",
        "Commercial Ready"
      ]}
      description="Commercial-grade work vehicle for professional turf management and utility operations. The EVOLUTION Turfman 1000 represents maximum capability and professional performance for Ocean County's commercial applications."
      tigoUrl="https://tigongolfcarts.com/evolution/turfman/1000/"
    />
  );
}