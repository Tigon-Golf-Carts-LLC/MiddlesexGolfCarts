import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import useScrollToTop from "@/hooks/useScrollToTop";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import InventoryPage from "@/pages/InventoryPage";
import RentalsPage from "@/pages/RentalsPage";
import ServicesPage from "@/pages/ServicesPage";
import AboutPage from "@/pages/AboutPage";
import DenagoPage from "@/pages/DenagoPage";
import EvolutionPage from "@/pages/EvolutionPage";
import VehicleDetailPage from "@/pages/VehicleDetailPage";
import ContactPage from "@/pages/ContactPage";
import ThankYouPage from "@/pages/ThankYouPage";
import ShowroomPage from "@/pages/ShowroomPage";
import NotFound from "@/pages/not-found";
import NewInventoryPage from "@/pages/NewInventoryPage";
import NewServicesPage from "@/pages/NewServicesPage";
import NewAboutPage from "@/pages/NewAboutPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";
// Policy Pages
import TermsConditionsPage from "@/pages/policies/TermsConditionsPage";
// Ocean County Town Pages
import {
  TomsRiverPage, BrickPage, LakewoodPage, JacksonPage, PointPleasantPage, WaretownPage,
  SeasideHeightsPage, SeasideParkPage, LavallettePage, BayHeadPage, MantolokingPage,
  OrtleyBeachPage, BarnegatPage, BarnegatLightPage, ForkedRiverPage, LanokaHarborPage,
  IslandHeightsPage, BeachwoodPage, SouthTomsRiverPage, PineBeachPage, OceanGatePage,
  BerkeleyPage, ManchesterPage, LaceyPage, PlumstedPage, NewEgyptPage, WhitingPage,
  BrownsMillsPage, BayvillePage, CrestwoodVillagePage, ShipBottomPage, SurfCityPage,
  HarveyCedarsPage, LongBeachTownshipPage, BeachHavenPage
} from "@/pages/towns/OceanCountyTownPages";
// Ocean County Rental Pages - Using existing infrastructure
// Note: These will be automatically handled by the existing rental page component structure
import ReturnPolicyPage from "@/pages/policies/ReturnPolicyPage";
import DeliveryPolicyPage from "@/pages/policies/DeliveryPolicyPage";
import RentalPolicyPage from "@/pages/policies/RentalPolicyPage";
import StoragePolicyPage from "@/pages/policies/StoragePolicyPage";
import PublishingPolicyPage from "@/pages/policies/PublishingPolicyPage";
import FeedbackPolicyPage from "@/pages/policies/FeedbackPolicyPage";
import CorrectionsPolicyPage from "@/pages/policies/CorrectionsPolicyPage";
import DiversityPolicyPage from "@/pages/policies/DiversityPolicyPage";
import EthicsPolicyPage from "@/pages/policies/EthicsPolicyPage";
import StaffingReportPage from "@/pages/policies/StaffingReportPage";

// Vehicle Detail Pages - All 37 Vehicles
// DENAGO Vehicles (6 models)
import DenagoEvCityPage from "@/pages/vehicles/DenagoEvCityPage";
import DenagoEvNomadPage from "@/pages/vehicles/DenagoEvNomadPage";
import DenagoEvNomadXlPage from "@/pages/vehicles/DenagoEvNomadXlPage";
import DenagoEvRoverXlPage from "@/pages/vehicles/DenagoEvRoverXlPage";
import DenagoEvRoverXl6Page from "@/pages/vehicles/DenagoEvRoverXl6Page";
import DenagoEvRoverXxlPage from "@/pages/vehicles/DenagoEvRoverXxlPage";

// EVOLUTION Vehicles (31 models)
// Carrier Series
import EvolutionCarrier6PlusPage from "@/pages/vehicles/EvolutionCarrier6PlusPage";
import EvolutionCarrier8PlusPage from "@/pages/vehicles/EvolutionCarrier8PlusPage";
// Classic Series
import EvolutionClassic2PlusPage from "@/pages/vehicles/EvolutionClassic2PlusPage";
import EvolutionClassic2ProPage from "@/pages/vehicles/EvolutionClassic2ProPage";
import EvolutionClassic4PlusPage from "@/pages/vehicles/EvolutionClassic4PlusPage";
import EvolutionClassic4ProPage from "@/pages/vehicles/EvolutionClassic4ProPage";
// D3 Series
import EvolutionD3StandardPage from "@/pages/vehicles/EvolutionD3StandardPage";
import EvolutionD3LiftedPage from "@/pages/vehicles/EvolutionD3LiftedPage";
// D5 Maverick Series
import EvolutionD5Maverick22Page from "@/pages/vehicles/EvolutionD5Maverick22Page";
import EvolutionD5Maverick22PlusPage from "@/pages/vehicles/EvolutionD5Maverick22PlusPage";
import EvolutionD5Maverick4Page from "@/pages/vehicles/EvolutionD5Maverick4Page";
import EvolutionD5Maverick4PlusPage from "@/pages/vehicles/EvolutionD5Maverick4PlusPage";
import EvolutionD5Maverick42PlusPage from "@/pages/vehicles/EvolutionD5Maverick42PlusPage";
import EvolutionD5Maverick6Page from "@/pages/vehicles/EvolutionD5Maverick6Page";
import EvolutionD5Maverick6PlusPage from "@/pages/vehicles/EvolutionD5Maverick6PlusPage";
// D5 Ranger Series
import EvolutionD5Ranger22Page from "@/pages/vehicles/EvolutionD5Ranger22Page";
import EvolutionD5Ranger22PlusPage from "@/pages/vehicles/EvolutionD5Ranger22PlusPage";
import EvolutionD5Ranger4Page from "@/pages/vehicles/EvolutionD5Ranger4Page";
import EvolutionD5Ranger4PlusPage from "@/pages/vehicles/EvolutionD5Ranger4PlusPage";
import EvolutionD5Ranger42PlusPage from "@/pages/vehicles/EvolutionD5Ranger42PlusPage";
import EvolutionD5Ranger6Page from "@/pages/vehicles/EvolutionD5Ranger6Page";
import EvolutionD5Ranger6PlusPage from "@/pages/vehicles/EvolutionD5Ranger6PlusPage";
// D6 Max Series
import EvolutionD6MaxGT4Page from "@/pages/vehicles/EvolutionD6MaxGT4Page";
import EvolutionD6MaxGT6Page from "@/pages/vehicles/EvolutionD6MaxGT6Page";
import EvolutionD6MaxXt4Page from "@/pages/vehicles/EvolutionD6MaxXt4Page";
import EvolutionD6MaxXT6Page from "@/pages/vehicles/EvolutionD6MaxXT6Page";
// Forester Series
import EvolutionForester4PlusPage from "@/pages/vehicles/EvolutionForester4PlusPage";
import EvolutionForester6PlusPage from "@/pages/vehicles/EvolutionForester6PlusPage";
// Turfman Series
import EvolutionTurfman200Page from "@/pages/vehicles/EvolutionTurfman200Page";
import EvolutionTurfman800Page from "@/pages/vehicles/EvolutionTurfman800Page";
import EvolutionTurfman1000Page from "@/pages/vehicles/EvolutionTurfman1000Page";

// Ocean County Municipality Rental Pages - Handled by existing infrastructure
// Note: Ocean County rental pages are dynamically generated using the existing rental page component structure
// Ocean County Community Pages - Removed old Montgomery County imports
// Note: Old Pennsylvania locations have been removed in favor of New Jersey Ocean County towns

const queryClient = new QueryClient();

function App() {
  // Global scroll-to-top on route changes
  useScrollToTop();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/inventory" component={NewInventoryPage} />
            <Route path="/rentals" component={RentalsPage} />
            <Route path="/services" component={NewServicesPage} />
            <Route path="/about" component={NewAboutPage} />
            <Route path="/denago" component={DenagoPage} />
            <Route path="/evolution" component={EvolutionPage} />
            <Route path="/vehicle/:id" component={VehicleDetailPage} />
            <Route path="/contact" component={ContactPage} />
            <Route path="/thank-you" component={ThankYouPage} />
            <Route path="/showroom" component={ShowroomPage} />
            <Route path="/privacy" component={PrivacyPolicyPage} />
            <Route path="/terms" component={TermsOfServicePage} />
            
            {/* Policy Pages */}
            <Route path="/policies/terms-conditions" component={TermsConditionsPage} />
            <Route path="/policies/return-policy" component={ReturnPolicyPage} />
            <Route path="/policies/delivery-policy" component={DeliveryPolicyPage} />
            <Route path="/policies/rental-policy" component={RentalPolicyPage} />
            <Route path="/policies/storage-policy" component={StoragePolicyPage} />
            <Route path="/policies/publishing-policy" component={PublishingPolicyPage} />
            <Route path="/policies/feedback-policy" component={FeedbackPolicyPage} />
            <Route path="/policies/corrections-policy" component={CorrectionsPolicyPage} />
            <Route path="/policies/diversity-policy" component={DiversityPolicyPage} />
            <Route path="/policies/ethics-policy" component={EthicsPolicyPage} />
            <Route path="/policies/staffing-report" component={StaffingReportPage} />
            
            {/* Ocean County Municipality Pages */}
            <Route path="/toms-river" component={TomsRiverPage} />
            <Route path="/brick" component={BrickPage} />
            <Route path="/lakewood" component={LakewoodPage} />
            <Route path="/jackson" component={JacksonPage} />
            <Route path="/point-pleasant" component={PointPleasantPage} />
            <Route path="/waretown" component={WaretownPage} />
            <Route path="/seaside-heights" component={SeasideHeightsPage} />
            <Route path="/seaside-park" component={SeasideParkPage} />
            <Route path="/lavallette" component={LavallettePage} />
            <Route path="/bay-head" component={BayHeadPage} />
            <Route path="/mantoloking" component={MantolokingPage} />
            <Route path="/ortley-beach" component={OrtleyBeachPage} />
            <Route path="/barnegat" component={BarnegatPage} />
            <Route path="/barnegat-light" component={BarnegatLightPage} />
            <Route path="/forked-river" component={ForkedRiverPage} />
            <Route path="/lanoka-harbor" component={LanokaHarborPage} />
            <Route path="/island-heights" component={IslandHeightsPage} />
            <Route path="/beachwood" component={BeachwoodPage} />
            <Route path="/south-toms-river" component={SouthTomsRiverPage} />
            <Route path="/pine-beach" component={PineBeachPage} />
            <Route path="/ocean-gate" component={OceanGatePage} />
            <Route path="/berkeley" component={BerkeleyPage} />
            <Route path="/manchester" component={ManchesterPage} />
            <Route path="/lacey" component={LaceyPage} />
            <Route path="/plumsted" component={PlumstedPage} />
            <Route path="/new-egypt" component={NewEgyptPage} />
            <Route path="/whiting" component={WhitingPage} />
            <Route path="/browns-mills" component={BrownsMillsPage} />
            <Route path="/bayville" component={BayvillePage} />
            <Route path="/crestwood-village" component={CrestwoodVillagePage} />
            <Route path="/ship-bottom" component={ShipBottomPage} />
            <Route path="/surf-city" component={SurfCityPage} />
            <Route path="/harvey-cedars" component={HarveyCedarsPage} />
            <Route path="/long-beach-township" component={LongBeachTownshipPage} />
            <Route path="/beach-haven" component={BeachHavenPage} />
            
            {/* Ocean County Rental Pages - Dynamically handled */}
            {/* Note: Rental pages for Ocean County towns are automatically generated using the existing infrastructure */}
            
            {/* Vehicle Detail Pages - All 37 Vehicles */}
            {/* DENAGO Vehicles (6 models) */}
            <Route path="/vehicles/denago-ev-city" component={DenagoEvCityPage} />
            <Route path="/vehicles/denago-ev-nomad" component={DenagoEvNomadPage} />
            <Route path="/vehicles/denago-ev-nomad-xl" component={DenagoEvNomadXlPage} />
            <Route path="/vehicles/denago-ev-rover-xl" component={DenagoEvRoverXlPage} />
            <Route path="/vehicles/denago-ev-rover-xl6" component={DenagoEvRoverXl6Page} />
            <Route path="/vehicles/denago-ev-rover-xxl" component={DenagoEvRoverXxlPage} />
            
            {/* EVOLUTION Vehicles (31 models) */}
            {/* Carrier Series */}
            <Route path="/vehicles/evolution-carrier-6-plus" component={EvolutionCarrier6PlusPage} />
            <Route path="/vehicles/evolution-carrier-8-plus" component={EvolutionCarrier8PlusPage} />
            
            {/* Classic Series */}
            <Route path="/vehicles/evolution-classic-2-plus" component={EvolutionClassic2PlusPage} />
            <Route path="/vehicles/evolution-classic-2-pro" component={EvolutionClassic2ProPage} />
            <Route path="/vehicles/evolution-classic-4-plus" component={EvolutionClassic4PlusPage} />
            <Route path="/vehicles/evolution-classic-4-pro" component={EvolutionClassic4ProPage} />
            
            {/* D3 Series */}
            <Route path="/vehicles/evolution-d3-standard" component={EvolutionD3StandardPage} />
            <Route path="/vehicles/evolution-d3-lifted" component={EvolutionD3LiftedPage} />
            
            {/* D5 Maverick Series */}
            <Route path="/vehicles/evolution-d5-maverick-22" component={EvolutionD5Maverick22Page} />
            <Route path="/vehicles/evolution-d5-maverick-22-plus" component={EvolutionD5Maverick22PlusPage} />
            <Route path="/vehicles/evolution-d5-maverick-4" component={EvolutionD5Maverick4Page} />
            <Route path="/vehicles/evolution-d5-maverick-4-plus" component={EvolutionD5Maverick4PlusPage} />
            <Route path="/vehicles/evolution-d5-maverick-42-plus" component={EvolutionD5Maverick42PlusPage} />
            <Route path="/vehicles/evolution-d5-maverick-6" component={EvolutionD5Maverick6Page} />
            <Route path="/vehicles/evolution-d5-maverick-6-plus" component={EvolutionD5Maverick6PlusPage} />
            
            {/* D5 Ranger Series */}
            <Route path="/vehicles/evolution-d5-ranger-22" component={EvolutionD5Ranger22Page} />
            <Route path="/vehicles/evolution-d5-ranger-22-plus" component={EvolutionD5Ranger22PlusPage} />
            <Route path="/vehicles/evolution-d5-ranger-4" component={EvolutionD5Ranger4Page} />
            <Route path="/vehicles/evolution-d5-ranger-4-plus" component={EvolutionD5Ranger4PlusPage} />
            <Route path="/vehicles/evolution-d5-ranger-42-plus" component={EvolutionD5Ranger42PlusPage} />
            <Route path="/vehicles/evolution-d5-ranger-6" component={EvolutionD5Ranger6Page} />
            <Route path="/vehicles/evolution-d5-ranger-6-plus" component={EvolutionD5Ranger6PlusPage} />
            
            {/* D6 Max Series */}
            <Route path="/vehicles/evolution-d6-max-gt4" component={EvolutionD6MaxGT4Page} />
            <Route path="/vehicles/evolution-d6-max-gt6" component={EvolutionD6MaxGT6Page} />
            <Route path="/vehicles/evolution-d6-max-xt4" component={EvolutionD6MaxXt4Page} />
            <Route path="/vehicles/evolution-d6-max-xt6" component={EvolutionD6MaxXT6Page} />
            
            {/* Forester Series */}
            <Route path="/vehicles/evolution-forester-4-plus" component={EvolutionForester4PlusPage} />
            <Route path="/vehicles/evolution-forester-6-plus" component={EvolutionForester6PlusPage} />
            
            {/* Turfman Series */}
            <Route path="/vehicles/evolution-turfman-200" component={EvolutionTurfman200Page} />
            <Route path="/vehicles/evolution-turfman-800" component={EvolutionTurfman800Page} />
            <Route path="/vehicles/evolution-turfman-1000" component={EvolutionTurfman1000Page} />
            
            {/* Montgomery County routes removed - now focusing on Ocean County, New Jersey */}
            
            {/* 404 Not Found Route */}
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}

export default App;
