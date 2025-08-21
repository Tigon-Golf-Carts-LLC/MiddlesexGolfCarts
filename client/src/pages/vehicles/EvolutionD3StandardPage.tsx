import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD3StandardImage from "@assets/D6-XT6-4wd-color-PORTIMAO-BLUE_1753135231312.png";

export default function EvolutionD3StandardPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D3 STANDARD"
      brand="EVOLUTION"
      series="D3"
      price="$14,995"
      image={evolutionD3StandardImage}
      seoTitle="EVOLUTION D3 Standard - Premium Performance Golf Cart | Waretown Golf Carts"
      seoDescription="Discover the EVOLUTION D3 Standard electric golf cart in Waretown, NJ. Premium performance vehicle with advanced features and superior engineering."
      seoKeywords="EVOLUTION D3 Standard, premium golf cart, performance vehicle, Waretown, New Jersey, advanced"
      canonicalUrl="https://WaretownGolfCarts.com/vehicles/evolution-d3-standard"
      seats="4"
      range="35 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "Premium Performance",
        "Advanced Engineering",
        "Superior Suspension",
        "High-Performance Motor",
        "Advanced Battery System",
        "Premium Interior",
        "Enhanced Safety",
        "Professional Grade"
      ]}
      description="Premium performance vehicle with advanced features and superior engineering. The EVOLUTION D3 Standard delivers exceptional performance for Ocean County's most demanding applications."
      tigoUrl="https://tigongolfcarts.com/evolution/d3/standard/"
    />
  );
}