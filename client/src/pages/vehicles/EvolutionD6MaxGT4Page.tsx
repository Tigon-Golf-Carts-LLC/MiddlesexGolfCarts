import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD6MaxGT4Image from "@assets/EVOLUTIOND6MAXGT4_1751893159004_1753135350620.jpg";

export default function EvolutionD6MaxGT4Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D6 MAX GT4"
      brand="EVOLUTION"
      series="D6 MAX"
      price="$13,595"
      image={evolutionD6MaxGT4Image}
      seoTitle="EVOLUTION D6 Max GT4 - High-Performance 4-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D6 Max GT4 electric golf cart in Middlesex County, NJ. High-performance 4-passenger vehicle with grand touring capabilities and premium features."
      seoKeywords="EVOLUTION D6 Max GT4, high-performance golf cart, grand touring, Middlesex County, New Jersey, premium"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d6-max-gt4"
      seats="4"
      range="40 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "High-Performance Motor",
        "Grand Touring Capabilities",
        "Premium Features",
        "Advanced Suspension",
        "Enhanced Electronics",
        "Luxury Interior",
        "Extended Range",
        "Performance Tuned"
      ]}
      description="High-performance 4-passenger vehicle with grand touring capabilities and premium features. The EVOLUTION D6 Max GT4 delivers exceptional performance and luxury for Middlesex County's discerning customers."
      tigoUrl="https://tigongolfcarts.com/evolution/d-max/gt4/"
    />
  );
}