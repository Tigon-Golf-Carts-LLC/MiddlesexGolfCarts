export interface Municipality {
  name: string;
  type: 'Borough' | 'City' | 'Township' | 'Community';
  slug: string;
  url: string;
}

export const OCEAN_COUNTY_MUNICIPALITIES: Municipality[] = [
  // Major Cities and Townships
  { name: "Toms River", type: "Township", slug: "toms-river", url: "/toms-river" },
  { name: "Brick", type: "Township", slug: "brick", url: "/brick" },
  { name: "Lakewood", type: "Township", slug: "lakewood", url: "/lakewood" },
  { name: "Jackson", type: "Township", slug: "jackson", url: "/jackson" },
  { name: "Point Pleasant", type: "Borough", slug: "point-pleasant", url: "/point-pleasant" },
  { name: "Waretown", type: "Community", slug: "waretown", url: "/waretown" },
  
  // Shore Communities
  { name: "Seaside Heights", type: "Borough", slug: "seaside-heights", url: "/seaside-heights" },
  { name: "Seaside Park", type: "Borough", slug: "seaside-park", url: "/seaside-park" },
  { name: "Lavallette", type: "Borough", slug: "lavallette", url: "/lavallette" },
  { name: "Bay Head", type: "Borough", slug: "bay-head", url: "/bay-head" },
  { name: "Mantoloking", type: "Borough", slug: "mantoloking", url: "/mantoloking" },
  { name: "Ortley Beach", type: "Community", slug: "ortley-beach", url: "/ortley-beach" },
  
  // Barnegat Bay Area
  { name: "Barnegat", type: "Township", slug: "barnegat", url: "/barnegat" },
  { name: "Barnegat Light", type: "Borough", slug: "barnegat-light", url: "/barnegat-light" },
  { name: "Forked River", type: "Community", slug: "forked-river", url: "/forked-river" },
  { name: "Lanoka Harbor", type: "Community", slug: "lanoka-harbor", url: "/lanoka-harbor" },
  { name: "Island Heights", type: "Borough", slug: "island-heights", url: "/island-heights" },
  
  // Inland Communities
  { name: "Beachwood", type: "Borough", slug: "beachwood", url: "/beachwood" },
  { name: "South Toms River", type: "Borough", slug: "south-toms-river", url: "/south-toms-river" },
  { name: "Pine Beach", type: "Borough", slug: "pine-beach", url: "/pine-beach" },
  { name: "Ocean Gate", type: "Borough", slug: "ocean-gate", url: "/ocean-gate" },
  { name: "Berkeley", type: "Township", slug: "berkeley", url: "/berkeley" },
  { name: "Manchester", type: "Township", slug: "manchester", url: "/manchester" },
  { name: "Lacey", type: "Township", slug: "lacey", url: "/lacey" },
  { name: "Plumsted", type: "Township", slug: "plumsted", url: "/plumsted" },
  
  // Pine Barrens Area
  { name: "New Egypt", type: "Community", slug: "new-egypt", url: "/new-egypt" },
  { name: "Whiting", type: "Community", slug: "whiting", url: "/whiting" },
  { name: "Browns Mills", type: "Community", slug: "browns-mills", url: "/browns-mills" },
  { name: "Bayville", type: "Community", slug: "bayville", url: "/bayville" },
  { name: "Crestwood Village", type: "Community", slug: "crestwood-village", url: "/crestwood-village" },
  
  // Additional Shore Towns
  { name: "Ship Bottom", type: "Borough", slug: "ship-bottom", url: "/ship-bottom" },
  { name: "Surf City", type: "Borough", slug: "surf-city", url: "/surf-city" },
  { name: "Harvey Cedars", type: "Borough", slug: "harvey-cedars", url: "/harvey-cedars" },
  { name: "Long Beach Township", type: "Township", slug: "long-beach-township", url: "/long-beach-township" },
  { name: "Beach Haven", type: "Borough", slug: "beach-haven", url: "/beach-haven" },
];