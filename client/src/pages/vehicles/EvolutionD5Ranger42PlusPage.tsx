import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger42PlusImage from "@assets/EVOLUTIOND5RANGER4+2PLUS(9)_1751893115782_1753135350622.jpg";

export default function EvolutionD5Ranger42PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 4+2 PLUS"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$11,595"
      image={evolutionD5Ranger42PlusImage}
      seoTitle="EVOLUTION D5 Ranger 4+2 Plus - Premium 6-Passenger Utility Vehicle | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Ranger 4+2 Plus electric golf cart in Middlesex County, NJ. Premium 6-passenger utility vehicle with enhanced features and work capabilities."
      seoKeywords="EVOLUTION D5 Ranger 4+2 Plus, premium utility vehicle, 6-passenger, Middlesex County, New Jersey, work"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-ranger-42-plus"
      seats="6"
      range="35 miles"
      topSpeed="22 mph"
      driveType="2x4"
      features={[
        "Premium Utility Design",
        "6-Passenger Seating",
        "4+2 Configuration",
        "Enhanced Work Capabilities",
        "Advanced Features",
        "Extended Range",
        "Group Utility",
        "Professional Grade"
      ]}
      description="Premium 6-passenger utility vehicle with enhanced features and work capabilities. The EVOLUTION D5 Ranger 4+2 Plus combines group transportation with professional-grade utility functionality for Middlesex County applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/4-2-plus/"
    />
  );
}