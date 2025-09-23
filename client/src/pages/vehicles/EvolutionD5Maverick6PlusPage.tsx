import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Maverick6PlusImage from "@assets/EVOLUTIOND5MAVERICK6PLUS_1751893115781_1753135350622.jpg";

export default function EvolutionD5Maverick6PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 MAVERICK 6 PLUS"
      brand="EVOLUTION"
      series="D5 MAVERICK"
      price="$11,995"
      image={evolutionD5Maverick6PlusImage}
      seoTitle="EVOLUTION D5 Maverick 6 Plus - Premium Large Group Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Maverick 6 Plus electric golf cart in Middlesex County, NJ. Premium 6-passenger seating with enhanced features and superior comfort."
      seoKeywords="EVOLUTION D5 Maverick 6 Plus, premium 6-passenger golf cart, enhanced features, Middlesex County, New Jersey, comfort"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-maverick-6-plus"
      seats="6"
      range="35 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "Premium 6-Passenger Seating",
        "Enhanced Features",
        "Superior Comfort",
        "Athletic Performance",
        "Advanced Suspension",
        "Premium Interior",
        "Extended Range",
        "Group Luxury"
      ]}
      description="Premium 6-passenger vehicle with enhanced features and superior comfort. The EVOLUTION D5 Maverick 6 Plus delivers group luxury with athletic performance for Middlesex County's premium market."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-maverick/6-plus/"
    />
  );
}