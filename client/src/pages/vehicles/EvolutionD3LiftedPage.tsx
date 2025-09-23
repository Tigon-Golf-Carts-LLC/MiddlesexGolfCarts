import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD3LiftedImage from "@assets/D6-XT6-4wd-color-PORTIMAO-BLUE_1753135231312.png";

export default function EvolutionD3LiftedPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D3 LIFTED"
      brand="EVOLUTION"
      series="D3"
      price="$17,995"
      image={evolutionD3LiftedImage}
      seoTitle="EVOLUTION D3 Lifted - Off-Road Performance Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION D3 Lifted electric golf cart in Middlesex County, NJ. Off-road performance with lifted suspension and enhanced ground clearance."
      seoKeywords="EVOLUTION D3 Lifted, off-road golf cart, lifted suspension, Middlesex County, New Jersey, performance"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-d3-lifted"
      seats="4"
      range="30 miles"
      topSpeed="25 mph"
      driveType="4x4"
      features={[
        "Lifted Suspension",
        "Enhanced Ground Clearance",
        "Off-Road Capabilities",
        "All-Terrain Tires",
        "4x4 Drive System",
        "Rugged Construction",
        "Premium Performance",
        "Adventure Ready"
      ]}
      description="Off-road performance with lifted suspension and enhanced capabilities. The EVOLUTION D3 Lifted conquers Middlesex County's toughest terrain with superior ground clearance and 4x4 drive."
      tigoUrl="https://tigongolfcarts.com/evolution/d3/lifted/"
    />
  );
}