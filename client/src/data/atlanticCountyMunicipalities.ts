// Complete list of all Atlantic County municipalities 
// Cities + Boroughs + Townships + Unincorporated Communities

export interface Municipality {
  name: string;
  type: 'City' | 'Borough' | 'Township' | 'Community';
  slug: string;
  url: string;
}

// Import Ocean County data as the new municipality list
import { OCEAN_COUNTY_MUNICIPALITIES } from './oceanCountyMunicipalities';

// Maintain backward compatibility by exporting Ocean County data as Atlantic County
export const ATLANTIC_COUNTY_MUNICIPALITIES = OCEAN_COUNTY_MUNICIPALITIES;

// Major communities for homepage display (first 24)
export const FEATURED_ATLANTIC_MUNICIPALITIES = ATLANTIC_COUNTY_MUNICIPALITIES.slice(0, 24);

// All municipalities count
export const TOTAL_ATLANTIC_MUNICIPALITIES = ATLANTIC_COUNTY_MUNICIPALITIES.length;