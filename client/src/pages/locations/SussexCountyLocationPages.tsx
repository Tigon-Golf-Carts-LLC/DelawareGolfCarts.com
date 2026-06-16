import LocationPageTemplate from "./LocationPageTemplate";
import { SUSSEX_COUNTY_MUNICIPALITIES } from "@/data/sussexCountyMunicipalities";

// Individual location page components for each Sussex County municipality
export const BethanyBeachPage = () => (
  <LocationPageTemplate
    municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'bethany-beach')!}
    coastal={{
      beachAccess:
        "In Bethany Beach, one of Delaware's family-friendly \"Quiet Resorts,\" a golf cart makes it easy to reach the boardwalk, the bandstand, and the shops along Garfield Parkway without circling for summer parking. It's a relaxed way to move between your place, the beach, and downtown.",
      ordinance:
        "Golf cart use on public roads is governed by Delaware state law and the Town of Bethany Beach's local ordinances, which set where and when carts may operate. We help you choose a properly equipped, street-legal cart and recommend confirming the latest local rules with the town before driving on public streets.",
      seasonal:
        "Summer is peak season along the Delaware Beaches and rental carts go quickly. Reserve daily, weekly, or full-season rentals early — we deliver throughout Bethany Beach, Sea Colony, and the surrounding coastal communities.",
      delivery:
        "We offer local delivery and pickup throughout Bethany Beach and nearby beach communities, so your cart is ready when your vacation or season starts.",
    }}
  />
);

export const BethelPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'bethel')!} />
);

export const BladesPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'blades')!} />
);

export const BridgevillePage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'bridgeville')!} />
);

export const DagsboroPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'dagsboro')!} />
);

export const DelmarPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'delmar')!} />
);

export const DeweyBeachPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'dewey-beach')!} />
);

export const EllendalesPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'ellendale')!} />
);

export const FenwickIslandPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'fenwick-island')!} />
);

export const FrankfordPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'frankford')!} />
);

export const GeorgetownPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'georgetown')!} />
);

export const GreenwoodPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'greenwood')!} />
);

export const HenlopenAcresPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'henlopen-acres')!} />
);

export const LaurelPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'laurel')!} />
);

export const LewesPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'lewes')!} />
);

export const MilfordPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'milford')!} />
);

export const MillsboroPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'millsboro')!} />
);

export const MillvillePage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'millville')!} />
);

export const MiltonPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'milton')!} />
);

export const OceanViewPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'ocean-view')!} />
);

export const RehobothBeachPage = () => (
  <LocationPageTemplate
    municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'rehoboth-beach')!}
    coastal={{
      beachAccess:
        "Rehoboth Beach, \"The Nation's Summer Capital,\" is famous for its mile-long boardwalk, lively Rehoboth Avenue downtown, and the nearby Tanger Outlets. A golf cart is a smart way to skip the parking hassle and enjoy the resort, with Silver Lake and Cape Henlopen close by.",
      ordinance:
        "Golf cart use on public roads is governed by Delaware state law and the City of Rehoboth Beach's local ordinances, which set where and when carts may operate. We help you choose a properly equipped, street-legal cart and recommend confirming the latest local rules with the city before driving on public streets.",
      seasonal:
        "Demand peaks across the Delaware Beaches every summer, so rental carts book up fast. Reserve daily, weekly, or full-season rentals early — we deliver throughout Rehoboth Beach and the surrounding resort communities.",
      delivery:
        "We offer local delivery and pickup throughout Rehoboth Beach and neighboring areas, so your cart is ready and waiting at the start of your stay or season.",
    }}
  />
);

export const SeafordPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'seaford')!} />
);

export const SelbyvillePage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'selbyville')!} />
);

export const SlaughterBeachPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'slaughter-beach')!} />
);

export const SouthBethanyPage = () => (
  <LocationPageTemplate municipality={SUSSEX_COUNTY_MUNICIPALITIES.find(m => m.slug === 'south-bethany')!} />
);