import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick6Image from "@assets/EVOLUTIOND5MAVERICK6_1751893115781_1753135350621.jpg";

export default function EvolutionD5Maverick6Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 6"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$10,995"
      image={evolutionD5Maverick6Image}
      seoTitle="EVOLUTION D5 Maverick 6 - Large Group Athletic Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 6 electric golf cart in Middlesex County, NJ. Large group seating with athletic performance and spacious design."
      seoKeywords="EVOLUTION D5 Maverick 6, large group golf cart, athletic performance, Middlesex County, New Jersey, spacious"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-6"
      seats="6"
      range="30 miles"
      topSpeed="22 mph"
      driveType="2x4"
      features={[
        "6-Passenger Seating",
        "Athletic Performance",
        "Spacious Design",
        "Group Transportation",
        "Enhanced Comfort",
        "Reliable Performance",
        "Sporty Styling",
        "Value Pricing"
      ]}
      description="Large group transportation with athletic performance and spacious design. The EVOLUTION D5 Maverick 6 provides comfortable seating for six with sporty styling for Middlesex County group activities."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/6/"
    />
  );
}