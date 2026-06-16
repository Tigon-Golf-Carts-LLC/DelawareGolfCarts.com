export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  county?: string;
  region?: string;
  blurb?: string;
  highlights?: string[];
}

export const SUSSEX_COUNTY_MUNICIPALITIES: Municipality[] = [
  {
    name: 'Bethany Beach', type: 'Town', slug: 'bethany-beach', url: '/bethany-beach-golf-carts', population: 954, coordinates: { lat: 38.5407, lng: -75.0635 },
    county: 'Sussex County', region: 'the Quiet Resorts area',
    blurb: "Bethany Beach is one of Delaware's family-friendly \"Quiet Resorts,\" where a street-legal golf cart is the perfect way to reach the boardwalk, the beach, and the shops along Garfield Parkway. We deliver, sell, and service golf carts throughout Bethany and the surrounding coastal communities.",
    highlights: ['Bethany Beach Boardwalk', 'Garfield Parkway shops', 'Coastal Highway (Route 1)', 'Sea Colony & nearby beach communities'],
  },
  {
    name: 'Bethel', type: 'Town', slug: 'bethel', url: '/bethel-golf-carts', population: 239, coordinates: { lat: 38.5590, lng: -75.6293 },
    county: 'Sussex County', region: 'western Sussex',
    blurb: "Bethel is a small, historic shipbuilding village on Broad Creek near the Maryland line, with a National Register historic district. A golf cart is a relaxed way to get around this quiet western Sussex community.",
    highlights: ['Broad Creek waterfront', 'Historic shipbuilding district', 'Near Laurel & Seaford', 'Western Sussex farmland'],
  },
  {
    name: 'Blades', type: 'Town', slug: 'blades', url: '/blades-golf-carts', population: 1179, coordinates: { lat: 38.6370, lng: -75.6076 },
    county: 'Sussex County', region: 'the Nanticoke River area',
    blurb: "Blades sits along the Nanticoke River directly across from Seaford in western Sussex County. It's a close-knit residential town where golf carts make easy work of neighborhood trips.",
    highlights: ['Nanticoke River', 'Adjacent to Seaford', 'Riverfront neighborhoods', 'Western Sussex County'],
  },
  {
    name: 'Bridgeville', type: 'Town', slug: 'bridgeville', url: '/bridgeville-golf-carts', population: 2568, coordinates: { lat: 38.7401, lng: -75.6002 },
    county: 'Sussex County', region: 'western Sussex',
    blurb: "Bridgeville is one of western Sussex County's oldest towns, home of the annual Apple-Scrapple Festival and the Heritage Shores golf community where carts are a way of life. We sell, rent, and service carts throughout the area.",
    highlights: ['Heritage Shores golf community', 'Apple-Scrapple Festival', 'Historic downtown', 'Route 13 corridor'],
  },
  {
    name: 'Dagsboro', type: 'Town', slug: 'dagsboro', url: '/dagsboro-golf-carts', population: 870, coordinates: { lat: 38.5501, lng: -75.2471 },
    county: 'Sussex County', region: 'the Indian River Bay area',
    blurb: "Dagsboro is a historic town near the Indian River Bay, home to the colonial-era Prince George's Chapel. Golf carts are popular for getting around its neighborhoods and nearby waterfront communities.",
    highlights: ["Prince George's Chapel", 'Near Indian River Bay', 'Route 113 corridor', 'Close to Frankford & Millsboro'],
  },
  {
    name: 'Delmar', type: 'Town', slug: 'delmar', url: '/delmar-golf-carts', population: 2027, coordinates: { lat: 38.4565, lng: -75.5777 },
    county: 'Sussex County', region: 'western Sussex on the Maryland line',
    blurb: "Delmar is famously \"The Little Town Too Big for One State,\" straddling the Delaware\u2013Maryland line in western Sussex. A golf cart is handy for getting around this twin-town community.",
    highlights: ['Delaware\u2013Maryland state line', 'State Street downtown', 'Near Salisbury, MD', 'Western Sussex County'],
  },
  {
    name: 'Dewey Beach', type: 'Town', slug: 'dewey-beach', url: '/dewey-beach-golf-carts', population: 353, coordinates: { lat: 38.6928, lng: -75.0713 },
    county: 'Sussex County', region: 'the Delaware Beaches',
    blurb: "Dewey Beach packs ocean surf, Rehoboth Bay, and a lively scene into a narrow strip along Coastal Highway. A golf cart is the ideal way to bounce between the bay, the beach, and dinner.",
    highlights: ['Atlantic Ocean beaches', 'Rehoboth Bay & watersports', 'Coastal Highway (Route 1)', 'Just south of Rehoboth Beach'],
  },
  {
    name: 'Ellendale', type: 'Town', slug: 'ellendale', url: '/ellendale-golf-carts', population: 487, coordinates: { lat: 38.8081, lng: -75.4248 },
    county: 'Sussex County', region: 'central Sussex',
    blurb: "Ellendale is a small inland Sussex town surrounded by farmland and the woods of nearby Redden State Forest. Golf carts suit its quiet, country pace.",
    highlights: ['Near Redden State Forest', 'Route 16', 'Central Sussex farmland', 'Close to Milton & Georgetown'],
  },
  {
    name: 'Fenwick Island', type: 'Town', slug: 'fenwick-island', url: '/fenwick-island-golf-carts', population: 343, coordinates: { lat: 38.4604, lng: -75.0535 },
    county: 'Sussex County', region: 'the Delaware Beaches',
    blurb: "Fenwick Island is Delaware's southernmost beach town, a quiet family resort beside its historic 1859 lighthouse and the Maryland line. Street-legal golf carts are a favorite way to reach the sand.",
    highlights: ['Fenwick Island Lighthouse', 'Atlantic beaches', 'Transpeninsular Line marker', 'Bordering Ocean City, MD'],
  },
  {
    name: 'Frankford', type: 'Town', slug: 'frankford', url: '/frankford-golf-carts', population: 790, coordinates: { lat: 38.5109, lng: -75.2335 },
    county: 'Sussex County', region: 'eastern Sussex',
    blurb: "Frankford is a small eastern Sussex town within easy reach of the Bethany-area beaches. It's an easygoing community where golf carts handle everyday errands well.",
    highlights: ['Historic small-town center', 'Route 113 corridor', 'Near Dagsboro & Selbyville', 'Close to the Quiet Resorts'],
  },
  {
    name: 'Georgetown', type: 'Town', slug: 'georgetown', url: '/georgetown-golf-carts', population: 7134, coordinates: { lat: 38.6901, lng: -75.3855 },
    county: 'Sussex County', region: 'central Sussex',
    blurb: "Georgetown is the seat of Sussex County, built around its historic town square known simply as \"The Circle\" and home to Delaware's unique Return Day tradition. We serve carts across this central Sussex hub.",
    highlights: ['The Circle (town square)', 'Sussex County seat', 'Return Day tradition', 'Georgetown\u2013Lewes Trail'],
  },
  {
    name: 'Greenwood', type: 'Town', slug: 'greenwood', url: '/greenwood-golf-carts', population: 990, coordinates: { lat: 38.8056, lng: -75.5932 },
    county: 'Sussex County', region: 'western Sussex',
    blurb: "Greenwood is a small agricultural town in western Sussex County near the Kent County line. Golf carts fit right in with its rural, neighborly character.",
    highlights: ['Western Sussex farmland', 'Route 13 corridor', 'Near Bridgeville', 'Small-town community'],
  },
  {
    name: 'Henlopen Acres', type: 'Town', slug: 'henlopen-acres', url: '/henlopen-acres-golf-carts', population: 122, coordinates: { lat: 38.7284, lng: -75.1043 },
    county: 'Sussex County', region: 'the Delaware Beaches',
    blurb: "Henlopen Acres is a tiny, leafy enclave adjoining Rehoboth Beach, home to the Rehoboth Art League and a quiet marina on the bay. Golf carts are perfectly suited to its peaceful residential lanes.",
    highlights: ['Rehoboth Art League', 'Henlopen Acres Marina', 'Adjacent to Rehoboth Beach', 'Quiet residential streets'],
  },
  {
    name: 'Laurel', type: 'Town', slug: 'laurel', url: '/laurel-golf-carts', population: 4317, coordinates: { lat: 38.5579, lng: -75.5710 },
    county: 'Sussex County', region: 'western Sussex',
    blurb: "Laurel sits on Broad Creek in western Sussex and boasts one of Delaware's largest historic districts, with Trap Pond State Park and its bald cypress forest nearby. Carts are great for exploring town and the waterfront.",
    highlights: ['Broad Creek waterfront', 'Trap Pond State Park nearby', 'Large historic district', 'Western Sussex County'],
  },
  {
    name: 'Lewes', type: 'City', slug: 'lewes', url: '/lewes-golf-carts', population: 3303, coordinates: { lat: 38.7747, lng: -75.1412 },
    county: 'Sussex County', region: 'the Delaware Beaches',
    blurb: "Lewes is \"the First Town in the First State,\" where historic streets meet Cape Henlopen State Park and the Cape May\u2013Lewes Ferry. A golf cart is a charming way to move between downtown and the beach.",
    highlights: ['Cape Henlopen State Park', 'Cape May\u2013Lewes Ferry', 'Historic Second Street', 'Lewes Beach & canal'],
  },
  {
    name: 'Milford', type: 'City', slug: 'milford', url: '/milford-golf-carts', population: 11190, coordinates: { lat: 38.9123, lng: -75.4299 },
    county: 'Kent & Sussex Counties', region: 'the Mispillion River area',
    blurb: "Milford straddles the Kent\u2013Sussex county line along the scenic Mispillion River, with a revitalized Riverwalk and historic downtown. A golf cart is a relaxed way to enjoy this growing river city.",
    highlights: ['Mispillion Riverwalk', 'Bicentennial Park', 'Historic downtown', 'Spans Kent & Sussex Counties'],
  },
  {
    name: 'Millsboro', type: 'Town', slug: 'millsboro', url: '/millsboro-golf-carts', population: 5247, coordinates: { lat: 38.5909, lng: -75.2902 },
    county: 'Sussex County', region: 'the Indian River area',
    blurb: "Millsboro sits at the head of the Indian River near the cart-friendly Long Neck and Pot-Nets communities. We sell, rent, and service golf carts throughout the area.",
    highlights: ['Indian River', 'Near Long Neck & Pot-Nets', 'Routes 113 & 24', 'Eastern Sussex County'],
  },
  {
    name: 'Millville', type: 'Town', slug: 'millville', url: '/millville-golf-carts', population: 617, coordinates: { lat: 38.5451, lng: -75.1221 },
    county: 'Sussex County', region: 'the Quiet Resorts area',
    blurb: "Millville is an inland town just minutes from Bethany Beach, anchored by the growing Millville by the Sea community. Golf carts are a common sight on its neighborhood streets.",
    highlights: ['Millville by the Sea', 'Route 26 to the beach', 'Near Ocean View & Bethany', 'Eastern Sussex County'],
  },
  {
    name: 'Milton', type: 'Town', slug: 'milton', url: '/milton-golf-carts', population: 3282, coordinates: { lat: 38.7773, lng: -75.3099 },
    county: 'Sussex County', region: 'the Broadkill River area',
    blurb: "Milton is a Victorian-era town on the Broadkill River, best known as the home of Dogfish Head Craft Brewery and a handsome historic district. Carts are a fun way to tour its tree-lined streets.",
    highlights: ['Dogfish Head Craft Brewery', 'Broadkill River', 'Victorian historic district', 'Near Lewes & Georgetown'],
  },
  {
    name: 'Ocean View', type: 'Town', slug: 'ocean-view', url: '/ocean-view-golf-carts', population: 2230, coordinates: { lat: 38.5426, lng: -75.0904 },
    county: 'Sussex County', region: 'the Quiet Resorts area',
    blurb: "Ocean View is an easygoing inland town near Bethany Beach and the Bear Trap Dunes golf community. Street-legal golf carts make quick work of trips to shops and the shore.",
    highlights: ['Bear Trap Dunes golf community', 'Route 26 corridor', 'Minutes from Bethany Beach', 'Eastern Sussex County'],
  },
  {
    name: 'Rehoboth Beach', type: 'City', slug: 'rehoboth-beach', url: '/rehoboth-beach-golf-carts', population: 1108, coordinates: { lat: 38.7095, lng: -75.0765 },
    county: 'Sussex County', region: 'the Delaware Beaches',
    blurb: "Rehoboth Beach is \"The Nation's Summer Capital,\" famous for its mile-long boardwalk, Tanger Outlets, and lively downtown. A golf cart is a smart way to skip parking and enjoy the resort.",
    highlights: ['Rehoboth Boardwalk', 'Tanger Outlets', 'Rehoboth Avenue downtown', 'Silver Lake & Cape Henlopen nearby'],
  },
  {
    name: 'Seaford', type: 'City', slug: 'seaford', url: '/seaford-golf-carts', population: 8421, coordinates: { lat: 38.6412, lng: -75.6110 },
    county: 'Sussex County', region: 'the Nanticoke River area',
    blurb: "Seaford, the \"Nylon Capital of the World,\" is a riverside city on the Nanticoke and the commercial hub of western Sussex. Carts are great for cruising its Riverwalk and neighborhoods.",
    highlights: ['Nanticoke River & Riverwalk', 'Nylon Capital heritage', 'Western Sussex hub', 'Route 13 corridor'],
  },
  {
    name: 'Selbyville', type: 'Town', slug: 'selbyville', url: '/selbyville-golf-carts', population: 2731, coordinates: { lat: 38.4582, lng: -75.2235 },
    county: 'Sussex County', region: 'eastern Sussex',
    blurb: "Selbyville is a friendly town near Fenwick Island and the Maryland line, with deep roots in Delaware's poultry industry. Golf carts are popular in its neighborhoods and nearby beach communities.",
    highlights: ['Near Fenwick Island', 'Bordering Ocean City, MD', 'Poultry-industry heritage', 'Routes 113 & 54'],
  },
  {
    name: 'Slaughter Beach', type: 'Town', slug: 'slaughter-beach', url: '/slaughter-beach-golf-carts', population: 207, coordinates: { lat: 38.8573, lng: -75.3065 },
    county: 'Sussex County', region: 'the Delaware Bay coast',
    blurb: "Slaughter Beach is a tranquil Delaware Bay town renowned as a horseshoe crab sanctuary, with the DuPont Nature Center and Marvel Saltwater Marsh nearby. Golf carts suit its quiet bayfront pace.",
    highlights: ['Delaware Bay beachfront', 'Horseshoe crab sanctuary', 'DuPont Nature Center nearby', 'Marvel Saltwater Marsh'],
  },
  {
    name: 'South Bethany', type: 'Town', slug: 'south-bethany', url: '/south-bethany-golf-carts', population: 449, coordinates: { lat: 38.5181, lng: -75.0657 },
    county: 'Sussex County', region: 'the Quiet Resorts area',
    blurb: "South Bethany, \"The Best Little Beach in Delaware,\" is a quiet residential resort laced with canals between Bethany Beach and Fenwick Island. Carts are an easy way to reach the sand and the water.",
    highlights: ['Residential canals', 'Quiet family beaches', 'Between Bethany & Fenwick', 'Coastal Highway (Route 1)'],
  },
];
