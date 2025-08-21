import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionD6MaxGT6Image from "@assets/EVOLUTIOND6MAXGT6_1751893159004_1753135350620.jpg";

export default function EvolutionD6MaxGT6Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION D6 MAX GT6"
      brand="EVOLUTION"
      series="D6 MAX"
      price="$15,595"
      image={evolutionD6MaxGT6Image}
      seoTitle="EVOLUTION D6 Max GT6 - Luxury 6-Passenger High-Performance Golf Cart | Waretown Golf Carts"
      seoDescription="Discover the EVOLUTION D6 Max GT6 electric golf cart in Waretown, NJ. Luxury 6-passenger high-performance vehicle with grand touring excellence."
      seoKeywords="EVOLUTION D6 Max GT6, luxury 6-passenger golf cart, high-performance, Waretown, New Jersey, grand touring"
      canonicalUrl="https://WaretownGolfCarts.com/vehicles/evolution-d6-max-gt6"
      seats="6"
      range="40 miles"
      topSpeed="25 mph"
      driveType="2x4"
      features={[
        "Luxury 6-Passenger Seating",
        "High-Performance Motor",
        "Grand Touring Excellence",
        "Premium Interior",
        "Advanced Technology",
        "Superior Comfort",
        "Extended Range",
        "Elite Performance"
      ]}
      description="Luxury 6-passenger high-performance vehicle with grand touring excellence. The EVOLUTION D6 Max GT6 represents the pinnacle of electric vehicle luxury and performance for Ocean County's elite market."
      tigoUrl="https://tigongolfcarts.com/evolution/d-max/gt6/"
    />
  );
}