import React from 'react';
import AtlanticCountyMunicipalityRentalPage from '@/pages/rentals/AtlanticCountyMunicipalityRentals';
import { OCEAN_COUNTY_MUNICIPALITIES } from '@/data/oceanCountyMunicipalities';

// Helper function to find municipality data
const findMunicipality = (slug: string) => {
  return OCEAN_COUNTY_MUNICIPALITIES.find(m => m.slug === slug);
};

// Toms River Township
export function TomsRiverPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="toms-river" />;
}

// Brick Township  
export function BrickPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="brick" />;
}

// Lakewood Township
export function LakewoodPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="lakewood" />;
}

// Jackson Township
export function JacksonPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="jackson" />;
}

// Point Pleasant Borough
export function PointPleasantPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="point-pleasant" />;
}

// Waretown Community
export function WaretownPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="waretown" />;
}

// Seaside Heights Borough
export function SeasideHeightsPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="seaside-heights" />;
}

// Seaside Park Borough
export function SeasideParkPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="seaside-park" />;
}

// Lavallette Borough
export function LavallettePage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="lavallette" />;
}

// Bay Head Borough
export function BayHeadPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="bay-head" />;
}

// Mantoloking Borough
export function MantolokingPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="mantoloking" />;
}

// Ortley Beach Community
export function OrtleyBeachPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="ortley-beach" />;
}

// Barnegat Township
export function BarnegatPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="barnegat" />;
}

// Barnegat Light Borough
export function BarnegatLightPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="barnegat-light" />;
}

// Forked River Community
export function ForkedRiverPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="forked-river" />;
}

// Lanoka Harbor Community
export function LanokaHarborPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="lanoka-harbor" />;
}

// Island Heights Borough
export function IslandHeightsPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="island-heights" />;
}

// Beachwood Borough
export function BeachwoodPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="beachwood" />;
}

// South Toms River Borough
export function SouthTomsRiverPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="south-toms-river" />;
}

// Pine Beach Borough
export function PineBeachPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="pine-beach" />;
}

// Ocean Gate Borough
export function OceanGatePage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="ocean-gate" />;
}

// Berkeley Township
export function BerkeleyPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="berkeley" />;
}

// Manchester Township
export function ManchesterPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="manchester" />;
}

// Lacey Township
export function LaceyPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="lacey" />;
}

// Plumsted Township
export function PlumstedPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="plumsted" />;
}

// New Egypt Community
export function NewEgyptPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="new-egypt" />;
}

// Whiting Community
export function WhitingPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="whiting" />;
}

// Browns Mills Community
export function BrownsMillsPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="browns-mills" />;
}

// Bayville Community
export function BayvillePage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="bayville" />;
}

// Crestwood Village Community
export function CrestwoodVillagePage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="crestwood-village" />;
}

// Ship Bottom Borough
export function ShipBottomPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="ship-bottom" />;
}

// Surf City Borough
export function SurfCityPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="surf-city" />;
}

// Harvey Cedars Borough
export function HarveyCedarsPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="harvey-cedars" />;
}

// Long Beach Township
export function LongBeachTownshipPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="long-beach-township" />;
}

// Beach Haven Borough
export function BeachHavenPage() {
  return <AtlanticCountyMunicipalityRentalPage municipalityName="beach-haven" />;
}