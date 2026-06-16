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

export const NEW_CASTLE_COUNTY_MUNICIPALITIES: Municipality[] = [
  {
    name: 'Arden', type: 'Village', slug: 'arden', url: '/arden-golf-carts', population: 430, coordinates: { lat: 39.8184, lng: -75.4893 },
    county: 'New Castle County', region: 'Brandywine Hundred',
    blurb: "Arden is a one-of-a-kind village founded in 1900 as a Georgist single-tax community and arts colony, with wooded lanes, shared greens, and the Gild Hall at its heart. A golf cart is a fitting way to move through this leafy, walkable village.",
    highlights: ['Single-tax community (founded 1900)', 'Arden Craft Shop Museum', 'Gild Hall & the Greens', 'Wooded village lanes'],
  },
  {
    name: 'Ardencroft', type: 'Village', slug: 'ardencroft', url: '/ardencroft-golf-carts', population: 226, coordinates: { lat: 39.8145, lng: -75.4835 },
    county: 'New Castle County', region: 'Brandywine Hundred',
    blurb: "Ardencroft is the youngest of the three Arden villages, founded in 1950 and notable as an early racially integrated community in Delaware. It shares the Ardens' single-tax roots and quiet, wooded character.",
    highlights: ['Founded 1950 (youngest Arden)', 'Pioneering integrated community', 'Single-tax village', 'Wooded commons & lanes'],
  },
  {
    name: 'Ardentown', type: 'Village', slug: 'ardentown', url: '/ardentown-golf-carts', population: 255, coordinates: { lat: 39.8073, lng: -75.4754 },
    county: 'New Castle County', region: 'Brandywine Hundred',
    blurb: "Ardentown is the second of the three single-tax Arden villages, established in 1922 next to Arden. Its quiet greens and shared commons make it ideal for getting around by cart.",
    highlights: ['Founded 1922 (second Arden)', 'Single-tax village', 'Shared greens & commons', 'Adjacent to Arden'],
  },
  {
    name: 'Bellefonte', type: 'Town', slug: 'bellefonte', url: '/bellefonte-golf-carts', population: 1225, coordinates: { lat: 39.7723, lng: -75.4654 },
    county: 'New Castle County', region: 'Brandywine Hundred',
    blurb: "Bellefonte is a small town just north of Wilmington along Philadelphia Pike near the Brandywine. A golf cart is a tidy way to navigate its compact neighborhood streets.",
    highlights: ['Just north of Wilmington', 'Philadelphia Pike', 'Near the Brandywine', 'Compact neighborhood streets'],
  },
  {
    name: 'Clayton', type: 'Town', slug: 'clayton', url: '/clayton-golf-carts', population: 3961, coordinates: { lat: 39.2901, lng: -75.6346 },
    county: 'New Castle County', region: 'the Smyrna-Clayton area',
    blurb: "Clayton sits beside Smyrna at the New Castle\u2013Kent line, a growing community along the Route 13 corridor. Carts are well suited to its residential streets.",
    highlights: ['Adjacent to Smyrna', 'Routes 13 & 300', 'Growing community', 'New Castle\u2013Kent line'],
  },
  {
    name: 'Delaware City', type: 'City', slug: 'delaware-city', url: '/delaware-city-golf-carts', population: 1885, coordinates: { lat: 39.5773, lng: -75.5893 },
    county: 'New Castle County', region: 'the Delaware River corridor',
    blurb: "Delaware City is a historic riverfront town and the gateway to Fort Delaware on Pea Patch Island, at the eastern end of the C&D Canal. Golf carts are a great way to enjoy Battery Park and the waterfront.",
    highlights: ['Fort Delaware & Pea Patch Island', 'C&D Canal', 'Battery Park riverfront', 'Historic Clinton Street'],
  },
  {
    name: 'Elsmere', type: 'Town', slug: 'elsmere', url: '/elsmere-golf-carts', population: 6229, coordinates: { lat: 39.7390, lng: -75.5896 },
    county: 'New Castle County', region: 'Greater Wilmington',
    blurb: "Elsmere is a compact suburban town just west of Wilmington near Kirkwood Highway. Its grid of neighborhood streets is easy to navigate by cart.",
    highlights: ['Just west of Wilmington', 'Near Kirkwood Highway', 'Suburban neighborhoods', 'Greater Wilmington area'],
  },
  {
    name: 'Middletown', type: 'Town', slug: 'middletown', url: '/middletown-golf-carts', population: 23192, coordinates: { lat: 39.4495, lng: -75.7163 },
    county: 'New Castle County', region: 'the MOT region',
    blurb: "Middletown is one of Delaware's fastest-growing towns, the anchor of the MOT (Middletown-Odessa-Townsend) region with master-planned communities where carts are common. We sell, rent, and service carts throughout the area.",
    highlights: ['Fast-growing MOT region', 'Master-planned communities', 'Route 301 corridor', 'Southern New Castle County'],
  },
  {
    name: 'New Castle', type: 'City', slug: 'new-castle', url: '/new-castle-golf-carts', population: 5285, coordinates: { lat: 39.6623, lng: -75.5663 },
    county: 'New Castle County', region: 'the Delaware River corridor',
    blurb: "New Castle is a beautifully preserved colonial town with cobblestone streets, The Green, and Battery Park along the Delaware River. A golf cart is a charming way to explore its historic district.",
    highlights: ['Historic colonial district', 'The Green & Battery Park', 'Delaware River waterfront', 'New Castle Court House Museum'],
  },
  {
    name: 'Newark', type: 'City', slug: 'newark', url: '/newark-golf-carts', population: 31454, coordinates: { lat: 39.6837, lng: -75.7497 },
    county: 'New Castle County', region: 'Greater Newark',
    blurb: "Newark is home to the University of Delaware, a vibrant Main Street, and White Clay Creek State Park. We serve golf carts across this lively college city.",
    highlights: ['University of Delaware', 'Main Street', 'White Clay Creek State Park', 'Newark Reservoir'],
  },
  {
    name: 'Newport', type: 'Town', slug: 'newport', url: '/newport-golf-carts', population: 1055, coordinates: { lat: 39.7170, lng: -75.6063 },
    county: 'New Castle County', region: 'Greater Wilmington',
    blurb: "Newport is a small historic town on the Christina River just southwest of Wilmington. Carts are a convenient way to get around its riverside neighborhoods.",
    highlights: ['Christina River', 'Just southwest of Wilmington', 'Routes 4 & 141', 'Historic small town'],
  },
  {
    name: 'Odessa', type: 'Town', slug: 'odessa', url: '/odessa-golf-carts', population: 364, coordinates: { lat: 39.4584, lng: -75.6635 },
    county: 'New Castle County', region: 'the MOT region',
    blurb: "Odessa is a historic Appoquinimink town famous for the Historic Odessa Foundation and its preserved 18th-century homes. Golf carts suit its quiet, history-rich streets.",
    highlights: ['Historic Odessa Foundation', 'Corbit-Sharp House', 'MOT region', 'Appoquinimink area'],
  },
  {
    name: 'Smyrna', type: 'Town', slug: 'smyrna', url: '/smyrna-golf-carts', population: 12883, coordinates: { lat: 39.2998, lng: -75.6046 },
    county: 'New Castle County', region: 'the Smyrna-Clayton area',
    blurb: "Smyrna is a growing town near Bombay Hook National Wildlife Refuge with a charming historic downtown straddling the Kent\u2013New Castle line. We serve carts throughout the area.",
    highlights: ['Historic downtown', 'Bombay Hook NWR nearby', 'Lake Como', 'Routes 13 & 1'],
  },
  {
    name: 'Townsend', type: 'Town', slug: 'townsend', url: '/townsend-golf-carts', population: 2257, coordinates: { lat: 39.3948, lng: -75.6935 },
    county: 'New Castle County', region: 'the MOT region',
    blurb: "Townsend is a small southern New Castle town in the growing MOT region near Blackbird State Forest. Carts are a good fit for its country-suburban setting.",
    highlights: ['Blackbird State Forest nearby', 'MOT region', 'Routes 13 & 71', 'Southern New Castle County'],
  },
  {
    name: 'Wilmington', type: 'City', slug: 'wilmington', url: '/wilmington-golf-carts', population: 70898, coordinates: { lat: 39.7391, lng: -75.5398 },
    county: 'New Castle County', region: 'Greater Wilmington',
    blurb: "Wilmington is Delaware's largest city, with a revitalized Riverfront, the scenic Brandywine, and historic estates like Nemours and Hagley nearby. We serve golf carts across the city and its suburbs.",
    highlights: ['Wilmington Riverfront', 'Brandywine Park', 'Nemours & Hagley nearby', 'Rodney Square downtown'],
  }
];
