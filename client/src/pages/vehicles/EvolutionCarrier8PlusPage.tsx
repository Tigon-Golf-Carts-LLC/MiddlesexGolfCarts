import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionCarrier8PlusImage from "@assets/EVOLUTIONCARRIER8PLUS_1751893115779_1753135231314.jpg";

export default function EvolutionCarrier8PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION CARRIER 8 PLUS"
      brand="EVOLUTION"
      series="CARRIER"
      price="$13,995"
      image={evolutionCarrier8PlusImage}
      seoTitle="EVOLUTION Carrier 8 Plus - 8-Passenger Utility Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Carrier 8 Plus electric golf cart in Middlesex County, NJ. Maximum 8-passenger seating with commercial-grade durability and utility features."
      seoKeywords="EVOLUTION Carrier 8 Plus, 8-passenger golf cart, utility vehicle, Middlesex County, New Jersey, commercial"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-carrier-8-plus"
      seats="8"
      range="25 miles"
      topSpeed="20 mph"
      driveType="2x4"
      features={[
        "8-Passenger Seating",
        "Commercial Grade Durability",
        "Heavy Duty Suspension",
        "Utility Cargo Bed",
        "All-Terrain Tires",
        "Enhanced Safety Features",
        "Weather Protection",
        "Fleet Management Ready"
      ]}
      description="Maximum capacity utility vehicle for commercial and large group transportation. The EVOLUTION Carrier 8 Plus delivers commercial-grade durability with 8-passenger seating for Middlesex County operations."
      tigoUrl="https://tigongolfcarts.com/evolution/carrier/8-plus/"
    />
  );
}