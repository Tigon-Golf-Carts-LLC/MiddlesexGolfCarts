import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick22PlusImage from "@assets/EVOLUTIOND5MAVERICK2+2PLUS_1751893115780_1753135231312.jpg";

export default function EvolutionD5Maverick22PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 2+2 PLUS"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$8,995"
      image={evolutionD5Maverick22PlusImage}
      seoTitle="EVOLUTION D5 Maverick 2+2 Plus - Enhanced 4-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 2+2 Plus electric golf cart in Middlesex County, NJ. Enhanced 4-passenger seating with premium features and superior performance."
      seoKeywords="EVOLUTION D5 Maverick 2+2 Plus, enhanced golf cart, 4-passenger, Middlesex County, New Jersey, premium"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-22-plus"
      seats="4"
      range="35 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "Enhanced 2+2 Seating",
        "Premium Features",
        "Superior Performance",
        "Advanced Suspension",
        "Premium Interior",
        "Enhanced Electronics",
        "Sporty Styling",
        "Extended Range"
      ]}
      description="Enhanced 4-passenger vehicle with premium features and superior performance. The EVOLUTION D5 Maverick 2+2 Plus delivers enhanced comfort and advanced features for Middlesex County families."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/2-plus-2-plus/"
    />
  );
}