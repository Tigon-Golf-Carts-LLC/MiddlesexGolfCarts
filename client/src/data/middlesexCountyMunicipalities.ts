export interface Municipality {
  name: string;
  type: 'Borough' | 'City' | 'Township' | 'Community';
  slug: string;
  url: string;
}

export const MIDDLESEX_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Cities
  { name: "New Brunswick", type: "City", slug: "new-brunswick", url: "/new-brunswick" },
  { name: "South Amboy", type: "City", slug: "south-amboy", url: "/south-amboy" },
  
  // Townships
  { name: "Cranbury Township", type: "Township", slug: "cranbury-township", url: "/cranbury-township" },
  { name: "East Brunswick Township", type: "Township", slug: "east-brunswick-township", url: "/east-brunswick-township" },
  { name: "Edison Township", type: "Township", slug: "edison-township", url: "/edison-township" },
  { name: "Monroe Township", type: "Township", slug: "monroe-township", url: "/monroe-township" },
  { name: "North Brunswick Township", type: "Township", slug: "north-brunswick-township", url: "/north-brunswick-township" },
  { name: "Old Bridge Township", type: "Township", slug: "old-bridge-township", url: "/old-bridge-township" },
  { name: "Piscataway Township", type: "Township", slug: "piscataway-township", url: "/piscataway-township" },
  { name: "Plainsboro Township", type: "Township", slug: "plainsboro-township", url: "/plainsboro-township" },
  { name: "South Brunswick Township", type: "Township", slug: "south-brunswick-township", url: "/south-brunswick-township" },
  { name: "Woodbridge Township", type: "Township", slug: "woodbridge-township", url: "/woodbridge-township" },
  
  // Boroughs
  { name: "Carteret", type: "Borough", slug: "carteret", url: "/carteret" },
  { name: "Dunellen", type: "Borough", slug: "dunellen", url: "/dunellen" },
  { name: "Helmetta", type: "Borough", slug: "helmetta", url: "/helmetta" },
  { name: "Highland Park", type: "Borough", slug: "highland-park", url: "/highland-park" },
  { name: "Jamesburg", type: "Borough", slug: "jamesburg", url: "/jamesburg" },
  { name: "Metuchen", type: "Borough", slug: "metuchen", url: "/metuchen" },
  { name: "Middlesex", type: "Borough", slug: "middlesex", url: "/middlesex" },
  { name: "Milltown", type: "Borough", slug: "milltown", url: "/milltown" },
  { name: "Perth Amboy", type: "Borough", slug: "perth-amboy", url: "/perth-amboy" },
  { name: "Sayreville", type: "Borough", slug: "sayreville", url: "/sayreville" },
  { name: "South Plainfield", type: "Borough", slug: "south-plainfield", url: "/south-plainfield" },
  { name: "South River", type: "Borough", slug: "south-river", url: "/south-river" },
  { name: "Spotswood", type: "Borough", slug: "spotswood", url: "/spotswood" },
];

// Major communities for homepage display (first 24)
export const FEATURED_MIDDLESEX_MUNICIPALITIES = MIDDLESEX_COUNTY_MUNICIPALITIES.slice(0, 24);

// All municipalities count
export const TOTAL_MIDDLESEX_MUNICIPALITIES = MIDDLESEX_COUNTY_MUNICIPALITIES.length;