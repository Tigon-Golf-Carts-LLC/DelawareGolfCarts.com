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

export const KENT_COUNTY_MUNICIPALITIES: Municipality[] = [
  {
    name: 'Bowers', type: 'Town', slug: 'bowers', url: '/bowers-golf-carts', population: 278, coordinates: { lat: 39.0567, lng: -75.3968 },
    county: 'Kent County', region: 'the Delaware Bay coast',
    blurb: "Bowers (Bowers Beach) is a small Delaware Bay fishing town where the Murderkill River meets the bay, known for its beaches and maritime museum. Golf carts are a natural fit for this laid-back waterfront village.",
    highlights: ['Bowers Beach', 'Delaware Bay', 'Murderkill River', 'Bowers Beach Maritime Museum'],
  },
  {
    name: 'Camden', type: 'Town', slug: 'camden', url: '/camden-golf-carts', population: 3715, coordinates: { lat: 39.1109, lng: -75.5521 },
    county: 'Kent County', region: 'Greater Dover',
    blurb: "Camden sits just south of Dover as part of the Camden-Wyoming community, with easy access to the state capital. Golf carts handle its neighborhood streets with ease.",
    highlights: ['Camden-Wyoming area', 'Just south of Dover', 'Route 13 corridor', 'Central Kent County'],
  },
  {
    name: 'Cheswold', type: 'Town', slug: 'cheswold', url: '/cheswold-golf-carts', population: 1923, coordinates: { lat: 39.2170, lng: -75.5821 },
    county: 'Kent County', region: 'Greater Dover',
    blurb: "Cheswold is a growing town just north of Dover with longstanding Lenape roots. It's a convenient central-Kent community where carts work well for local trips.",
    highlights: ['Just north of Dover', 'Route 42', 'Growing residential community', 'Central Kent County'],
  },
  {
    name: 'Dover', type: 'City', slug: 'dover', url: '/dover-golf-carts', population: 39403, coordinates: { lat: 39.1573, lng: -75.5277 },
    county: 'Kent County', region: 'central Kent County',
    blurb: "Dover is Delaware's state capital, home to Legislative Hall, the historic Green, Dover Air Force Base, and Dover Motor Speedway. We serve golf carts across the capital region.",
    highlights: ['Legislative Hall & The Green', 'Dover Air Force Base', 'Dover Motor Speedway', 'Bombay Hook NWR nearby'],
  },
  {
    name: 'Farmington', type: 'Town', slug: 'farmington', url: '/farmington-golf-carts', population: 92, coordinates: { lat: 38.8804, lng: -75.5924 },
    county: 'Kent County', region: 'western Kent',
    blurb: "Farmington is one of Delaware's smallest towns, a tiny farming community in western Kent near Harrington. Golf carts suit its quiet country setting.",
    highlights: ['Small farming community', 'Near Harrington', 'Western Kent farmland', 'Route 13 corridor'],
  },
  {
    name: 'Felton', type: 'Town', slug: 'felton', url: '/felton-golf-carts', population: 1316, coordinates: { lat: 38.9548, lng: -75.5721 },
    county: 'Kent County', region: 'southern Kent',
    blurb: "Felton is a small southern-Kent town close to Killens Pond State Park. It's a relaxed community where carts are great for getting around.",
    highlights: ['Near Killens Pond State Park', 'Route 13 corridor', 'Southern Kent County', 'Small-town community'],
  },
  {
    name: 'Frederica', type: 'Town', slug: 'frederica', url: '/frederica-golf-carts', population: 1073, coordinates: { lat: 38.9723, lng: -75.4646 },
    county: 'Kent County', region: 'the Murderkill River area',
    blurb: "Frederica is a historic town on the Murderkill River near Barratt's Chapel, known as the \"Cradle of Methodism in America.\" Golf carts are an easy way to explore its streets.",
    highlights: ["Barratt's Chapel nearby", 'Murderkill River', 'Historic district', 'Near Bowers & Milford'],
  },
  {
    name: 'Harrington', type: 'City', slug: 'harrington', url: '/harrington-golf-carts', population: 3774, coordinates: { lat: 38.9234, lng: -75.5799 },
    county: 'Kent County', region: 'western Kent',
    blurb: "Harrington is home to the Delaware State Fair and Harrington Raceway & Casino, a lively hub in western Kent County. We sell, rent, and service carts throughout the area.",
    highlights: ['Delaware State Fairgrounds', 'Harrington Raceway & Casino', 'Route 13 corridor', 'Western Kent County'],
  },
  {
    name: 'Hartly', type: 'Town', slug: 'hartly', url: '/hartly-golf-carts', population: 73, coordinates: { lat: 39.1587, lng: -75.7124 },
    county: 'Kent County', region: 'western Kent',
    blurb: "Hartly is a tiny crossroads community amid the farmland of western Kent County. Golf carts fit its quiet, rural character.",
    highlights: ['Rural western Kent', 'Farmland crossroads', 'Route 44', 'West of Dover'],
  },
  {
    name: 'Houston', type: 'Town', slug: 'houston', url: '/houston-golf-carts', population: 374, coordinates: { lat: 38.9162, lng: -75.5099 },
    county: 'Kent County', region: 'southern Kent',
    blurb: "Houston is a small southern-Kent town between Milford and Harrington. It's a peaceful community well suited to getting around by cart.",
    highlights: ['Between Milford & Harrington', 'Route 13 corridor', 'Southern Kent County', 'Small-town setting'],
  },
  {
    name: 'Kenton', type: 'Town', slug: 'kenton', url: '/kenton-golf-carts', population: 261, coordinates: { lat: 39.2262, lng: -75.6688 },
    county: 'Kent County', region: 'northwestern Kent',
    blurb: "Kenton is a small historic crossroads town in northwestern Kent County near Smyrna. Carts are handy for its quiet local roads.",
    highlights: ['Historic crossroads village', 'Route 300', 'Near Smyrna', 'Northwestern Kent County'],
  },
  {
    name: 'Leipsic', type: 'Town', slug: 'leipsic', url: '/leipsic-golf-carts', population: 196, coordinates: { lat: 39.2398, lng: -75.5199 },
    county: 'Kent County', region: 'the Delaware Bay marshes',
    blurb: "Leipsic is a small riverside town beside Bombay Hook National Wildlife Refuge, long known for crabbing on the Leipsic River. Golf carts suit its tranquil setting.",
    highlights: ['Bombay Hook NWR nearby', 'Leipsic River', 'Known for crabbing', 'East of Dover'],
  },
  {
    name: 'Little Creek', type: 'Town', slug: 'little-creek', url: '/little-creek-golf-carts', population: 195, coordinates: { lat: 39.1648, lng: -75.4474 },
    county: 'Kent County', region: 'the Delaware Bay marshes',
    blurb: "Little Creek is a small town east of Dover surrounded by the wildlife areas and marshes along the Delaware Bay. Carts are a relaxed way to get around.",
    highlights: ['Little Creek Wildlife Area', 'Delaware Bay marshes', 'Just east of Dover', 'Central Kent County'],
  },
  {
    name: 'Magnolia', type: 'Town', slug: 'magnolia', url: '/magnolia-golf-carts', population: 225, coordinates: { lat: 39.0701, lng: -75.4765 },
    county: 'Kent County', region: 'Greater Dover',
    blurb: "Magnolia is a small, historic town just south of Dover near Camden. Golf carts are a comfortable fit for its quiet streets.",
    highlights: ['Just south of Dover', 'Historic small town', 'Near Camden', 'Route 1 corridor'],
  },
  {
    name: 'Milford', type: 'City', slug: 'milford', url: '/milford-golf-carts', population: 11190, coordinates: { lat: 38.9123, lng: -75.4299 },
    county: 'Kent & Sussex Counties', region: 'the Mispillion River area',
    blurb: "Milford straddles the Kent\u2013Sussex county line along the scenic Mispillion River, with a revitalized Riverwalk and historic downtown. A golf cart is a relaxed way to enjoy this growing river city.",
    highlights: ['Mispillion Riverwalk', 'Bicentennial Park', 'Historic downtown', 'Spans Kent & Sussex Counties'],
  },
  {
    name: 'Viola', type: 'Town', slug: 'viola', url: '/viola-golf-carts', population: 157, coordinates: { lat: 38.9909, lng: -75.5685 },
    county: 'Kent County', region: 'southern Kent',
    blurb: "Viola is a tiny farming town in southern Kent County near Felton. Its quiet country roads are well suited to golf carts.",
    highlights: ['Small farming community', 'Near Felton', 'Southern Kent County', 'Route 13 corridor'],
  },
  {
    name: 'Woodside', type: 'Town', slug: 'woodside', url: '/woodside-golf-carts', population: 181, coordinates: { lat: 39.0717, lng: -75.5654 },
    county: 'Kent County', region: 'Greater Dover',
    blurb: "Woodside is a small community just south of Dover in central Kent County. Carts make easy work of local errands here.",
    highlights: ['Just south of Dover', 'Central Kent County', 'Route 13 corridor', 'Small-town setting'],
  },
  {
    name: 'Wyoming', type: 'Town', slug: 'wyoming', url: '/wyoming-golf-carts', population: 1313, coordinates: { lat: 39.1187, lng: -75.5596 },
    county: 'Kent County', region: 'Greater Dover',
    blurb: "Wyoming, paired with neighboring Camden, is a historic town just southwest of Dover with a charming historic district. Golf carts are popular for neighborhood trips.",
    highlights: ['Camden-Wyoming area', 'Historic district', 'Just southwest of Dover', 'Central Kent County'],
  }
];
