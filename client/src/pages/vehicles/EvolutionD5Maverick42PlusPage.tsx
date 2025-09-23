import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick42PlusImage from "@assets/EVOLUTIOND5MAVERICK4+2PLUS_1751893115780_1753135231312.jpg";

export default function EvolutionD5Maverick42PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 4+2 PLUS"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$11,995"
      image={evolutionD5Maverick42PlusImage}
      seoTitle="EVOLUTION D5 Maverick 4+2 Plus - 6-Passenger Premium Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 4+2 Plus electric golf cart in Middlesex County, NJ. Premium 6-passenger seating with enhanced features and family comfort."
      seoKeywords="EVOLUTION D5 Maverick 4+2 Plus, 6-passenger golf cart, premium family, Middlesex County, New Jersey, enhanced"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-42-plus"
      seats="6"
      range="35 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "6-Passenger Seating",
        "4+2 Configuration",
        "Premium Features",
        "Family Comfort",
        "Enhanced Performance",
        "Advanced Suspension",
        "Premium Interior",
        "Extended Range"
      ]}
      description="Premium 6-passenger vehicle with 4+2 seating configuration and enhanced features. The EVOLUTION D5 Maverick 4+2 Plus offers maximum family comfort for Middlesex County group transportation."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/4-2-plus/"
    />
  );
}