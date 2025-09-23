import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger4Image from "@assets/EVOLUTIOND5RANGER4_1751893115782_1753135350622.jpg";

export default function EvolutionD5Ranger4Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 4"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$8,695"
      image={evolutionD5Ranger4Image}
      seoTitle="EVOLUTION D5 Ranger 4 - Utility 4-Passenger Work Vehicle | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Ranger 4 electric golf cart in Middlesex County, NJ. Utility-focused 4-passenger work vehicle with durability and performance."
      seoKeywords="EVOLUTION D5 Ranger 4, utility work vehicle, 4-passenger, Middlesex County, New Jersey, durability"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-ranger-4"
      seats="4"
      range="30 miles"
      topSpeed="20 mph"
      driveType="2x4"
      features={[
        "Utility Work Vehicle",
        "4-Passenger Seating",
        "Durability Focus",
        "Heavy-Duty Design",
        "Work Performance",
        "Reliable Operation",
        "Cargo Capability",
        "Value Engineering"
      ]}
      description="Utility-focused 4-passenger work vehicle with durability and performance. The EVOLUTION D5 Ranger 4 delivers reliable operation and cargo capability for Middlesex County's utility and work applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/4/"
    />
  );
}