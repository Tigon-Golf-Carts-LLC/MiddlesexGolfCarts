import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger22Image from "@assets/EVOLUTIOND5RANGER2+2_1751893115781_1753135350622.jpg";

export default function EvolutionD5Ranger22Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 2+2"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$7,695"
      image={evolutionD5Ranger22Image}
      seoTitle="EVOLUTION D5 Ranger 2+2 - Utility 4-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Ranger 2+2 electric golf cart in Middlesex County, NJ. Utility-focused 4-passenger seating with 2+2 configuration and work capabilities."
      seoKeywords="EVOLUTION D5 Ranger 2+2, utility golf cart, 4-passenger, Middlesex County, New Jersey, work vehicle"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-ranger-22"
      seats="4"
      range="30 miles"
      topSpeed="20 mph"
      driveType="2x4"
      features={[
        "Utility-Focused Design",
        "2+2 Seating Configuration",
        "Work Capabilities",
        "Durable Construction",
        "Cargo Area",
        "Heavy-Duty Suspension",
        "Reliable Performance",
        "Value Pricing"
      ]}
      description="Utility-focused 4-passenger vehicle with 2+2 seating configuration and work capabilities. The EVOLUTION D5 Ranger 2+2 combines passenger comfort with utility functionality for Middlesex County work applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/2-plus-2/"
    />
  );
}