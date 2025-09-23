import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionClassic2PlusImage from "@assets/EVOLUTIONCLASSIC2PLUS_1751893115779_1753135231314.jpg";

export default function EvolutionClassic2PlusPage() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION CLASSIC 2 PLUS"
      brand="EVOLUTION"
      series="CLASSIC"
      price="$6,695"
      image={evolutionClassic2PlusImage}
      seoTitle="EVOLUTION Classic 2 Plus - 2-Passenger Golf Cart | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Classic 2 Plus electric golf cart in Middlesex County, NJ. Affordable 2-passenger seating with essential features and reliable performance."
      seoKeywords="EVOLUTION Classic 2 Plus, 2-passenger golf cart, affordable, Middlesex County, New Jersey, basic"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-classic-2-plus"
      seats="2"
      range="20 miles"
      topSpeed="15 mph"
      driveType="2x4"
      features={[
        "2-Passenger Seating",
        "Affordable Entry Level",
        "Reliable Performance",
        "Easy Maintenance",
        "Compact Design",
        "Essential Features",
        "Quiet Operation",
        "Energy Efficient"
      ]}
      description="Affordable entry-level golf cart with reliable performance and essential features. The EVOLUTION Classic 2 Plus offers great value for Middlesex County residents seeking basic transportation."
      tigoUrl="https://tigongolfcarts.com/evolution/classic/2-plus/"
    />
  );
}