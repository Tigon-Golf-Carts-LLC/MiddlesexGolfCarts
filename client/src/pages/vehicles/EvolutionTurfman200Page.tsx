import VehicleDetailPage from "@/components/VehicleDetailPage";
import evolutionTurfman200Image from "@assets/EVOLUTIONTURFMAN200_1751893159006_1753135437837.jpg";

export default function EvolutionTurfman200Page() {
  return (
    <VehicleDetailPage
      vehicleName="EVOLUTION TURFMAN 200"
      brand="EVOLUTION"
      series="TURFMAN"
      price="$6,795"
      image={evolutionTurfman200Image}
      seoTitle="EVOLUTION Turfman 200 - Compact Utility Work Vehicle | Middlesex Golf Carts"
      seoDescription="Discover the EVOLUTION Turfman 200 electric utility vehicle in Middlesex County, NJ. Compact work vehicle designed for turf management and light utility applications."
      seoKeywords="EVOLUTION Turfman 200, compact utility vehicle, turf management, Middlesex County, New Jersey, work vehicle"
      canonicalUrl="https://middlesexgolfcarts.com/vehicles/evolution-turfman-200"
      seats="2"
      range="20 miles"
      topSpeed="15 mph"
      driveType="2x4"
      features={[
        "Compact Utility Design",
        "Turf Management Ready",
        "Light Utility Applications",
        "Efficient Operation",
        "Maneuverability Focus",
        "Work-Ready Platform",
        "Value Engineering",
        "Maintenance Friendly"
      ]}
      description="Compact work vehicle designed for turf management and light utility applications. The EVOLUTION Turfman 200 offers efficient operation and excellent maneuverability for Middlesex County's maintenance and grounds care needs."
      tigoUrl="https://tigongolfcarts.com/evolution/turfman/200/"
    />
  );
}