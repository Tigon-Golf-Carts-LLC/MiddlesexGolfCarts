import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionTurfman800Image from "@assets/EVOLUTIONTURFMAN800_1751893159006_1753135437836.jpg";

export default function EvolutionTurfman800Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION TURFMAN 800"
      brand="EVOLUTION"
      series="TURFMAN"
      price="$9,995"
      image={evolutionTurfman800Image}
      seoTitle="EVOLUTION Turfman 800 - Heavy-Duty Utility Work Vehicle | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Turfman 800 electric utility vehicle in Middlesex County, NJ. Heavy-duty work vehicle for demanding turf management and utility applications."
      seoKeywords="EVOLUTION Turfman 800, heavy-duty utility vehicle, turf management, Middlesex County, New Jersey, work vehicle"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-turfman-800"
      seats="2"
      range="30 miles"
      topSpeed="20 mph"
      driveType="4x4"
      features={[
        "Heavy-Duty Construction",
        "Demanding Applications",
        "Advanced Turf Management",
        "4x4 Drive System",
        "Enhanced Capabilities",
        "Professional Grade",
        "Extended Range",
        "Work Performance"
      ]}
      description="Heavy-duty work vehicle for demanding turf management and utility applications. The EVOLUTION Turfman 800 delivers professional-grade performance with 4x4 capabilities for Middlesex County's challenging work environments."
      tigoUrl="https://tigongolfcarts.com/evolution/turfman/800/"
    />
  );
}