import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionForester6PlusImage from "@assets/EVOLUTIONFORESTER6PLUS_1751893159005_1753135437837.jpg";

export default function EvolutionForester6PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION FORESTER 6 PLUS"
      brand="EVOLUTION"
      series="FORESTER"
      price="$9,995"
      image={evolutionForester6PlusImage}
      seoTitle="EVOLUTION Forester 6 Plus - Large Group Adventure Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Forester 6 Plus electric golf cart in Middlesex County, NJ. Large group adventure vehicle with 6-passenger seating and enhanced outdoor capabilities."
      seoKeywords="EVOLUTION Forester 6 Plus, large group adventure golf cart, 6-passenger, Middlesex County, New Jersey, outdoor"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-forester-6-plus"
      seats="6"
      range="25 miles"
      topSpeed="18 mph"
      driveType="2x4"
      features={[
        "Large Group Adventure",
        "6-Passenger Seating",
        "Enhanced Outdoor Capabilities",
        "All-Terrain Ready",
        "Group Exploration",
        "Rugged Design",
        "Nature Access",
        "Adventure Group Package"
      ]}
      description="Large group adventure vehicle with 6-passenger seating and enhanced outdoor capabilities. The EVOLUTION Forester 6 Plus enables group exploration and nature access for Middlesex County's outdoor enthusiasts."
      tigoUrl="https://tigongolfcarts.com/evolution/forester/6-plus/"
    />
  );
}