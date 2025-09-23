import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick22Image from "@assets/EVOLUTIOND5MAVERICK2+2_1751893115780_1753135231312.jpg";

export default function EvolutionD5Maverick22Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 2+2"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$7,995"
      image={evolutionD5Maverick22Image}
      seoTitle="EVOLUTION D5 Maverick 2+2 - 4-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 2+2 electric golf cart in Middlesex County, NJ. Versatile 4-passenger seating with 2+2 configuration and athletic performance."
      seoKeywords="EVOLUTION D5 Maverick 2+2, 4-passenger golf cart, 2+2 seating, Middlesex County, New Jersey, versatile"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-22"
      seats="4"
      range="30 miles"
      topSpeed="22 mph"
      driveType="2x4"
      features={[
        "2+2 Seating Configuration",
        "Athletic Performance",
        "Versatile Design",
        "Enhanced Suspension",
        "Sporty Styling",
        "Comfortable Seating",
        "Reliable Performance",
        "Value Pricing"
      ]}
      description="Versatile 4-passenger vehicle with 2+2 seating configuration and athletic performance. The EVOLUTION D5 Maverick 2+2 offers sporty styling and comfortable seating for Middlesex County adventures."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2/"
    />
  );
}