import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionForester4PlusImage from "@assets/EVOLUTIONFORESTER4PLUS_1751893159005_1753135437836.jpg";

export default function EvolutionForester4PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION FORESTER 4 PLUS"
      brand="EVOLUTION"
      series="FORESTER"
      price="$6,995"
      image={evolutionForester4PlusImage}
      seoTitle="EVOLUTION Forester 4 Plus - Outdoor Adventure Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Forester 4 Plus electric golf cart in Middlesex County, NJ. Outdoor adventure vehicle with 4-passenger seating and rugged capabilities."
      seoKeywords="EVOLUTION Forester 4 Plus, outdoor adventure golf cart, 4-passenger, Middlesex County, New Jersey, rugged"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-forester-4-plus"
      seats="4"
      range="25 miles"
      topSpeed="18 mph"
      driveType="2x4"
      features={[
        "Outdoor Adventure Ready",
        "4-Passenger Seating",
        "Rugged Capabilities",
        "All-Terrain Design",
        "Durable Construction",
        "Nature Exploration",
        "Enhanced Ground Clearance",
        "Adventure Package"
      ]}
      description="Outdoor adventure vehicle with 4-passenger seating and rugged capabilities. The EVOLUTION Forester 4 Plus is designed for nature exploration and outdoor adventures in Middlesex County's diverse terrain."
      tigoUrl="https://tigongolfcarts.com/evolution/forester/4-plus/"
    />
  );
}