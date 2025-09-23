import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger22PlusImage from "@assets/EVOLUTIOND5RANGER2+2PLUS_1751893115782_1753135350622.jpg";

export default function EvolutionD5Ranger22PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 2+2 PLUS"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$8,695"
      image={evolutionD5Ranger22PlusImage}
      seoTitle="EVOLUTION D5 Ranger 2+2 Plus - Enhanced Utility Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Ranger 2+2 Plus electric golf cart in Middlesex County, NJ. Enhanced utility vehicle with premium features and 4-passenger comfort."
      seoKeywords="EVOLUTION D5 Ranger 2+2 Plus, enhanced utility golf cart, 4-passenger, Middlesex County, New Jersey, premium"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-ranger-22-plus"
      seats="4"
      range="35 miles"
      topSpeed="22 mph"
      driveType="2x4"
      features={[
        "Enhanced Utility Design",
        "Premium Features",
        "4-Passenger Comfort",
        "Improved Performance",
        "Advanced Suspension",
        "Enhanced Electronics",
        "Extended Range",
        "Work-Ready"
      ]}
      description="Enhanced utility vehicle with premium features and 4-passenger comfort. The EVOLUTION D5 Ranger 2+2 Plus delivers improved performance and advanced features for Middlesex County's utility applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2-plus/"
    />
  );
}