import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Shield, Truck, ArrowRight, Waves, CalendarDays, Sun } from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";
import { generateSimpleDelawareMapsEmbed } from "@/utils/delawareGoogleMaps";
import { getNearbyMunicipalities } from "@/utils/nearbyMunicipalities";
import type { Municipality } from "@/data/sussexCountyMunicipalities";

interface CoastalContent {
  beachAccess: string;
  ordinance: string;
  seasonal: string;
  delivery: string;
}

interface LocationPageProps {
  municipality: Municipality;
  coastal?: CoastalContent;
}

// Swap this for the dealership's direct Google Business review link when available.
const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?q=Delaware+Golf+Carts+reviews";

export default function LocationPageTemplate({ municipality, coastal }: LocationPageProps) {
  const { name, slug, county, region, blurb, highlights } = municipality;
  const nearby = getNearbyMunicipalities(slug, 4);
  const metaDescription = blurb ? `${blurb.split(". ")[0]}.` : undefined;
  
  const servicesOffered = [
    "DENAGO Electric Golf Cart Sales",
    "EVOLUTION Golf Cart Sales", 
    "Golf Cart Rentals & Leasing",
    "Professional Maintenance & Repair",
    "Battery Service & Replacement",
    "Custom Modifications & Accessories",
    "Delivery & Pickup Service",
    "Trade-In & Financing Options"
  ];

  const locationFeatures = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Free Local Delivery",
      description: `Complimentary delivery service throughout ${name} and surrounding areas`
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Comprehensive Warranty",
      description: "Full manufacturer warranties on all new DENAGO and EVOLUTION vehicles"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Expert Service Team",
      description: "Certified technicians specializing in electric golf cart maintenance"
    }
  ];

  return (
    <>
      <SEOHead 
        pageConfig={{
          pageType: "location",
          pageName: "locations",
          h1Text: `${name} Golf Carts`,
          townName: name,
          customDescription: metaDescription,
        }}
        canonicalUrl={`https://delawaregolfcarts.com${municipality.url}`}
        ogType="website"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section 
          className="relative py-20 px-4 text-white overflow-hidden"
          style={getHeroBackgroundStyle(`location-${slug}`)}
        >
          <div className="relative max-w-7xl mx-auto text-center z-10">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              SERVING {name.toUpperCase()}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {name} Golf Carts
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto">
              {blurb ??
                `Premium DENAGO and EVOLUTION electric golf cart sales, rentals, and service in ${name}, Delaware. Your trusted Delaware golf cart specialists.`}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/inventory">
                <Button size="lg" variant="outline" className="bg-white text-gray-900 border-white hover:bg-gray-100">
                  View Available Golf Carts
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Location Services */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Services in {name}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive golf cart solutions for residents and businesses in {name}, Delaware. 
                From sales to service, we're your local Delaware golf cart experts.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {locationFeatures.map((feature, index) => (
                <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto bg-theme-orange/10 rounded-full flex items-center justify-center mb-4">
                      <div className="text-theme-orange">
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-center">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Services We Offer in {name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    {servicesOffered.map((service, index) => (
                      <div key={index} className="flex items-center">
                        <ArrowRight className="w-5 h-5 text-theme-orange mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-700 mt-6 pt-6 border-t border-gray-200">
                    Explore the brands we carry:{" "}
                    <Link href="/denago-golf-carts-delaware" className="text-theme-orange underline font-medium">
                      Denago golf carts in Delaware
                    </Link>{" "}
                    and the{" "}
                    <Link href="/evolution-classic-4-pro-delaware" className="text-theme-orange underline font-medium">
                      Evolution Classic 4 Pro
                    </Link>
                    .
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-theme-orange mr-3" />
                      <div>
                        <p className="font-semibold">Phone</p>
                        <p className="text-gray-600">1-844-844-6638</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 text-theme-orange mr-3" />
                      <div>
                        <p className="font-semibold">Email</p>
                        <p className="text-gray-600">info@delawaregolfcarts.com</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-theme-orange mr-3" />
                      <div>
                        <p className="font-semibold">Hours</p>
                        <p className="text-gray-600">Mon-Sat: 9AM-6PM</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-theme-orange mr-3" />
                      <div>
                        <p className="font-semibold">Service Area</p>
                        <p className="text-gray-600">{name} & Delaware</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Local Area Highlights */}
        {highlights && highlights.length > 0 && (
          <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold mb-4 text-gray-900">
                  Golf Carts in {name}, Delaware
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  {region && county
                    ? `Located in ${county}, ${name} sits within ${region}. Here are some of the local landmarks and areas we proudly serve:`
                    : `Here are some of the local landmarks and areas around ${name} we proudly serve:`}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center bg-white rounded-lg shadow-sm p-4"
                  >
                    <div className="w-10 h-10 bg-theme-orange/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="w-5 h-5 text-theme-orange" />
                    </div>
                    <span className="text-gray-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Coastal / Beach Community Section */}
        {coastal && (
          <section className="py-16 px-4 bg-white border-t border-gray-100">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="bg-theme-orange text-white px-5 py-2 text-sm font-bold mb-4">
                  DELAWARE BEACH COMMUNITY
                </Badge>
                <h2 className="text-4xl font-bold mb-4 text-gray-900">
                  Golf Carts for the {name} Beach Lifestyle
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  {name} is one of Delaware's coastal communities, and a street-legal golf cart is
                  one of the easiest ways to enjoy it. Here's how we help residents and summer
                  visitors get around.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-theme-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Waves className="w-6 h-6 text-theme-orange" />
                      </div>
                      <CardTitle className="text-xl text-gray-900">Beach &amp; Boardwalk Access</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{coastal.beachAccess}</p>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-theme-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Shield className="w-6 h-6 text-theme-orange" />
                      </div>
                      <CardTitle className="text-xl text-gray-900">Street-Legal &amp; Town Rules</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{coastal.ordinance}</p>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-theme-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <CalendarDays className="w-6 h-6 text-theme-orange" />
                      </div>
                      <CardTitle className="text-xl text-gray-900">Seasonal Rentals</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{coastal.seasonal}</p>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-theme-orange/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Truck className="w-6 h-6 text-theme-orange" />
                      </div>
                      <CardTitle className="text-xl text-gray-900">Local Delivery</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{coastal.delivery}</p>
                  </CardContent>
                </Card>
              </div>

              <p className="text-sm text-gray-500 text-center mt-8 max-w-3xl mx-auto">
                <Sun className="w-4 h-4 inline-block text-theme-orange mr-1 align-text-bottom" />
                Golf cart road use in {name} is regulated by Delaware state law and local town
                ordinances. Please confirm current rules with the Town of {name} before operating on
                public streets — we're happy to help you choose a compliant, street-legal cart.
              </p>
            </div>
          </section>
        )}

        {/* Google Maps Section */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Find Us in {name}
              </h2>
              <p className="text-xl text-gray-600">
                We serve {name} and all surrounding areas in Delaware
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-2xl text-gray-900">Service Area Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center">
                        <MapPin className="w-5 h-5 text-theme-orange mr-3" />
                        <div>
                          <p className="font-semibold">Primary Service Location</p>
                          <p className="text-gray-600">{name}, Delaware</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Truck className="w-5 h-5 text-theme-orange mr-3" />
                        <div>
                          <p className="font-semibold">Delivery Radius</p>
                          <p className="text-gray-600">15 miles from {name} city center</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Star className="w-5 h-5 text-theme-orange mr-3" />
                        <div>
                          <p className="font-semibold">Coverage Area</p>
                          <p className="text-gray-600">All of Delaware</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="w-full h-96 rounded-lg shadow-lg overflow-hidden">
                <iframe
                  src={generateSimpleDelawareMapsEmbed(name, municipality.coordinates)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${name}, Delaware - Delaware Golf Carts Service Area`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Rentals & Lease internal links */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Rent or Lease a Golf Cart in {name}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Not ready to buy? You can also rent or lease a street-legal golf cart in {name} and
                across Delaware.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Golf Cart Rentals</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">
                    Daily, weekly, and seasonal rentals delivered throughout {name}. Perfect for
                    vacations, events, and trying before you buy.
                  </p>
                  <Link href="/rentals">
                    <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white">
                      Rent a golf cart in {name}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Golf Cart Leasing</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">
                    Flexible 12, 24, and 36-month lease terms with low monthly payments. A smart
                    option for {name} residents and businesses.
                  </p>
                  <Link href="/golf-cart-lease">
                    <Button className="w-full bg-theme-primary hover:bg-blue-800 text-white">
                      Lease options near {name}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Nearby Communities */}
        {nearby.length > 0 && (
          <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-4xl font-bold mb-4 text-gray-900">
                  Golf Cart Sales, Rentals & Service Near {name}
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  Delaware Golf Carts also serves these nearby communities. Explore
                  golf carts in the towns closest to {name}:
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {nearby.map((place) => (
                  <Link key={place.slug} href={place.url}>
                    <Card className="shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full">
                      <CardContent className="flex items-center p-5">
                        <MapPin className="w-5 h-5 text-theme-orange mr-3 flex-shrink-0" />
                        <span className="text-gray-800 font-semibold">
                          {place.name} Golf Carts
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leave a Review Prompt */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-4" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-7 h-7 text-theme-orange fill-theme-orange"
                />
              ))}
            </div>
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Are You a Golf Cart Customer in {name}?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              If we've helped you with golf cart sales, rentals, or service in {name},
              we'd love to hear about it. Your honest review helps neighbors across
              Delaware find us.
            </p>
            <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-theme-orange hover:bg-orange-600 text-white"
              >
                <Star className="w-5 h-5 mr-2" />
                Leave Us a Review
              </Button>
            </a>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 px-4 bg-theme-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Get Started in {name}?
            </h2>
            <p className="text-xl mb-8">
              Contact Delaware Golf Carts today for expert golf cart sales, rentals, and service 
              throughout {name} and all of Delaware.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now: 1-844-844-6638
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-white text-theme-primary border-white hover:bg-gray-100">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Us Online
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}