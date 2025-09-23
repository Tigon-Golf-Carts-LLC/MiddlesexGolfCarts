import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD5Ranger6Image from "@assets/EVOLUTIOND5RANGER6_1751893159004_1753135350623.jpg";

export default function EvolutionD5Ranger6Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D5 RANGER 6"
      brand="EVOLUTION"
      series="D5 RANGER"
      price="$10,595"
      image={evolutionD5Ranger6Image}
      seoTitle="EVOLUTION D5 Ranger 6 - Large Group Utility Vehicle | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D5 Ranger 6 electric golf cart in Middlesex County, NJ. Large group utility vehicle with 6-passenger seating and work performance."
      seoKeywords="EVOLUTION D5 Ranger 6, large group utility vehicle, 6-passenger, Middlesex County, New Jersey, work performance"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d5-ranger-6"
      seats="6"
      range="30 miles"
      topSpeed="20 mph"
      driveType="2x4"
      features={[
        "Large Group Utility",
        "6-Passenger Seating",
        "Work Performance",
        "Durable Construction",
        "Utility Focus",
        "Group Transportation",
        "Reliable Operation",
        "Value Pricing"
      ]}
      description="Large group utility vehicle with 6-passenger seating and work performance. The EVOLUTION D5 Ranger 6 provides reliable group transportation with utility functionality for Middlesex County operations."
      tigoUrl="https://tigongolfcarts.com/evolution/d5-ranger/6/"
    />
  );
}