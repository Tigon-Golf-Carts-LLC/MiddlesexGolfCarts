import MunicipalityRentalPage from "@/components/MunicipalityRentalPage";

// Helper component for Middlesex County municipalities
const MiddlesexCountyMunicipalityPage = ({ municipalityName }: { municipalityName: string }) => {
  // Find the municipality data to get the type
  const MIDDLESEX_COUNTY_MUNICIPALITIES = [
    { name: "New Brunswick", type: "City", slug: "new-brunswick" },
    { name: "South Amboy", type: "City", slug: "south-amboy" },
    { name: "Cranbury", type: "Township", slug: "cranbury-township" },
    { name: "East Brunswick", type: "Township", slug: "east-brunswick-township" },
    { name: "Edison", type: "Township", slug: "edison-township" },
    { name: "Monroe", type: "Township", slug: "monroe-township" },
    { name: "North Brunswick", type: "Township", slug: "north-brunswick-township" },
    { name: "Old Bridge", type: "Township", slug: "old-bridge-township" },
    { name: "Piscataway", type: "Township", slug: "piscataway-township" },
    { name: "Plainsboro", type: "Township", slug: "plainsboro-township" },
    { name: "South Brunswick", type: "Township", slug: "south-brunswick-township" },
    { name: "Woodbridge", type: "Township", slug: "woodbridge-township" },
    { name: "Carteret", type: "Borough", slug: "carteret" },
    { name: "Dunellen", type: "Borough", slug: "dunellen" },
    { name: "Helmetta", type: "Borough", slug: "helmetta" },
    { name: "Highland Park", type: "Borough", slug: "highland-park" },
    { name: "Jamesburg", type: "Borough", slug: "jamesburg" },
    { name: "Metuchen", type: "Borough", slug: "metuchen" },
    { name: "Middlesex", type: "Borough", slug: "middlesex" },
    { name: "Milltown", type: "Borough", slug: "milltown" },
    { name: "Perth Amboy", type: "Borough", slug: "perth-amboy" },
    { name: "Sayreville", type: "Borough", slug: "sayreville" },
    { name: "South Plainfield", type: "Borough", slug: "south-plainfield" },
    { name: "South River", type: "Borough", slug: "south-river" },
    { name: "Spotswood", type: "Borough", slug: "spotswood" },
  ] as const;

  const municipality = MIDDLESEX_COUNTY_MUNICIPALITIES.find(m => m.slug === municipalityName);
  if (!municipality) {
    return <div>Municipality not found</div>;
  }

  return (
    <MunicipalityRentalPage 
      municipalityName={municipality.name}
      municipalityType={municipality.type}
      slug={municipality.slug}
    />
  );
};

// Cities
export function NewBrunswickPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="new-brunswick" />;
}

export function SouthAmboyPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="south-amboy" />;
}

// Townships
export function CranburyTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="cranbury-township" />;
}

export function EastBrunswickTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="east-brunswick-township" />;
}

export function EdisonTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="edison-township" />;
}

export function MonroeTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="monroe-township" />;
}

export function NorthBrunswickTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="north-brunswick-township" />;
}

export function OldBridgeTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="old-bridge-township" />;
}

export function PiscatawayTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="piscataway-township" />;
}

export function PlainsboroTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="plainsboro-township" />;
}

export function SouthBrunswickTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="south-brunswick-township" />;
}

export function WoodbridgeTownshipPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="woodbridge-township" />;
}

// Boroughs
export function CarteretPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="carteret" />;
}

export function DunellenPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="dunellen" />;
}

export function HelmettaPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="helmetta" />;
}

export function HighlandParkPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="highland-park" />;
}

export function JamesburgPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="jamesburg" />;
}

export function MetuchenPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="metuchen" />;
}

export function MiddlesexPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="middlesex" />;
}

export function MilltownPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="milltown" />;
}

export function PerthAmboyPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="perth-amboy" />;
}

export function SayrevillePage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="sayreville" />;
}

export function SouthPlainfieldPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="south-plainfield" />;
}

export function SouthRiverPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="south-river" />;
}

export function SpotswoodPage() {
  return <MiddlesexCountyMunicipalityPage municipalityName="spotswood" />;
}