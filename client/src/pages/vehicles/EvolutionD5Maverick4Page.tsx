import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick4Image from "@assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135231312.jpg";

export default function EvolutionD5Maverick4Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 4"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$8,995"
      image={evolutionD5Maverick4Image}
      seoTitle="EVOLUTION D5 Maverick 4 - Athletic Performance Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 4 electric golf cart in Middlesex County, NJ. Athletic performance with 4-passenger seating and dynamic capabilities."
      seoKeywords="EVOLUTION D5 Maverick 4, athletic golf cart, 4-passenger, Middlesex County, New Jersey, performance"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-4"
      seats="4"
      range="30 miles"
      topSpeed="22 mph"
      driveType="2x4"
      features={[
        "Athletic Performance",
        "4-Passenger Seating",
        "Dynamic Capabilities",
        "Sporty Design",
        "Enhanced Handling",
        "Responsive Steering",
        "Performance Tuned",
        "Competitive Pricing"
      ]}
      description="Athletic performance vehicle with 4-passenger seating and dynamic capabilities. The EVOLUTION D5 Maverick 4 delivers sporty performance and enhanced handling for Middlesex County's active lifestyle."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/4/"
    />
  );
}