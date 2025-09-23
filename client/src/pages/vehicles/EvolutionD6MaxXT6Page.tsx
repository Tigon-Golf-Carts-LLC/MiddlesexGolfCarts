import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD6MaxXT6Image from "@assets/EVOLUTIOND6MAXXT6_1751893159005_1753135437836.jpg";

export default function EvolutionD6MaxXT6Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D6 MAX XT6"
      brand="EVOLUTION"
      series="D6 MAX"
      price="$17,595"
      image={evolutionD6MaxXT6Image}
      seoTitle="EVOLUTION D6 Max XT6 - Extreme Performance 6-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D6 Max XT6 electric golf cart in Middlesex County, NJ. Extreme performance 6-passenger vehicle with maximum capabilities and premium features."
      seoKeywords="EVOLUTION D6 Max XT6, extreme performance golf cart, 6-passenger, Middlesex County, New Jersey, maximum capabilities"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d6-max-xt6"
      seats="6"
      range="45 miles"
      topSpeed="28 mph"
      driveType="4x4"
      features={[
        "Extreme Performance",
        "6-Passenger Seating",
        "Maximum Capabilities",
        "4x4 Drive System",
        "Premium Features",
        "Advanced Technology",
        "Superior Range",
        "Elite Engineering"
      ]}
      description="Extreme performance 6-passenger vehicle with maximum capabilities and premium features. The EVOLUTION D6 Max XT6 delivers elite engineering and superior performance for Middlesex County's most demanding applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d-max/xt6/"
    />
  );
}