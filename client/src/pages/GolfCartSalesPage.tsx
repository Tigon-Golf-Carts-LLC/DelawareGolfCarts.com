import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Phone, Shield, DollarSign, Truck, Wrench } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

import denagoEvCityImage from "@assets/DENAGONEVCITY_1751893047472_1753135231313.jpg";
import denagoEvNomadImage from "@assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg";
import denagoEvRoverXlImage from "@assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg";
import denagoEvRoverXl6Image from "@assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg";
import denagoEvRoverXxlImage from "@assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg";
import evolutionClassic4ProImage from "@assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg";

const SITE = "https://delawaregolfcarts.com";

const salesModels = [
  {
    name: "DENAGO EV City",
    image: denagoEvCityImage,
    brand: "Denago",
    category: "Street Legal",
    price: 15000,
    seats: 2,
    range: "40 miles",
    topSpeed: "25 mph",
    href: "/denago-golf-carts-delaware",
  },
  {
    name: "DENAGO EV Nomad",
    image: denagoEvNomadImage,
    brand: "Denago",
    category: "Off-Road",
    price: 8495,
    seats: 2,
    range: "35 miles",
    topSpeed: "20 mph",
    href: "/denago-golf-carts-delaware",
  },
  {
    name: "DENAGO EV Rover XL",
    image: denagoEvRoverXlImage,
    brand: "Denago",
    category: "Utility",
    price: 9995,
    seats: 2,
    range: "45 miles",
    topSpeed: "25 mph",
    href: "/denago-golf-carts-delaware",
  },
  {
    name: "DENAGO EV Rover XL6",
    image: denagoEvRoverXl6Image,
    brand: "Denago",
    category: "Utility",
    price: 11995,
    seats: 6,
    range: "40 miles",
    topSpeed: "25 mph",
    href: "/denago-golf-carts-delaware",
  },
  {
    name: "DENAGO EV Rover XXL",
    image: denagoEvRoverXxlImage,
    brand: "Denago",
    category: "Utility",
    price: 11995,
    seats: 4,
    range: "40 miles",
    topSpeed: "25 mph",
    href: "/denago-golf-carts-delaware",
  },
  {
    name: "EVOLUTION Classic 4 Pro",
    image: evolutionClassic4ProImage as string | undefined,
    brand: "Evolution",
    category: "Street Ready",
    price: 6995,
    seats: 4,
    range: "35 miles",
    topSpeed: "20 mph",
    href: "/evolution-classic-4-pro-delaware",
  },
];

const salesFaqs = [
  {
    q: "Where can I buy a golf cart in Delaware?",
    a: "Delaware Golf Carts sells new Denago and Evolution electric golf carts to customers across the entire state — from Rehoboth Beach, Lewes, and Bethany Beach to Dover, Newark, and Wilmington. Call 1-844-844-6638 to discuss models and availability.",
  },
  {
    q: "How much does a new golf cart cost in Delaware?",
    a: "New golf carts at Delaware Golf Carts start at $6,995 for the Evolution Classic 4 Pro, with Denago EV models ranging from $8,495 up to $15,000 for the street-legal EV City. Final pricing depends on model, configuration, and accessories.",
  },
  {
    q: "Do you offer financing on golf cart sales?",
    a: "Yes. We offer financing options so you can spread the cost of your golf cart over time, plus trade-in options if you have an existing cart. Contact us for current rates and to get pre-qualified.",
  },
  {
    q: "Do you deliver golf carts across Delaware?",
    a: "Yes. We deliver purchased golf carts statewide throughout Delaware and provide certified service and genuine parts for every brand we sell.",
  },
];

export default function GolfCartSalesPage() {
  const sellingPoints = [
    {
      icon: Shield,
      title: "Authorized Dealer",
      text: "Factory warranties on every new Denago and Evolution golf cart we sell.",
    },
    {
      icon: DollarSign,
      title: "Financing & Trade-In",
      text: "Flexible financing options and trade-in offers to fit your budget.",
    },
    {
      icon: Truck,
      title: "Statewide Delivery",
      text: "We deliver your new golf cart anywhere in Delaware.",
    },
    {
      icon: Wrench,
      title: "Certified Service",
      text: "Genuine parts and certified technicians for the life of your cart.",
    },
  ];

  return (
    <>
      <BlogSEO
        title="Delaware Golf Cart Sales | New Denago & Evolution Carts for Sale"
        description="Golf cart sales in Delaware — shop new Denago & Evolution electric carts with statewide delivery, warranties & financing. Call 1-844-844-6638 or get a quote."
        canonicalUrl={`${SITE}/golf-cart-sales-delaware`}
        image="/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"
        imageAlt="New Denago and Evolution golf carts for sale at Delaware Golf Carts"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AutoDealer",
              name: "Delaware Golf Carts",
              telephone: "+1-844-844-6638",
              url: `${SITE}/golf-cart-sales-delaware`,
              areaServed: { "@type": "State", name: "Delaware" },
              description:
                "Golf cart sales in Delaware. Authorized Denago and Evolution dealer offering new electric golf carts with financing, statewide delivery, and certified service.",
            },
            {
              "@type": "ItemList",
              name: "Golf Carts For Sale in Delaware",
              itemListElement: salesModels.map((m, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Product",
                  name: m.name,
                  category: m.category,
                  brand: { "@type": "Brand", name: m.brand },
                  offers: {
                    "@type": "Offer",
                    price: m.price,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock",
                    seller: { "@type": "AutoDealer", name: "Delaware Golf Carts" },
                  },
                },
              })),
            },
            {
              "@type": "FAQPage",
              mainEntity: salesFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Golf Cart Sales",
                  item: `${SITE}/golf-cart-sales-delaware`,
                },
              ],
            },
          ],
        }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section
          className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white bg-cover bg-center bg-no-repeat"
          style={getHeroBackgroundStyle("inventory")}
        >
          <div className="max-w-7xl mx-auto text-center">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              DELAWARE GOLF CART SALES
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              Delaware Golf Cart Sales
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Shop new Denago and Evolution electric golf carts for sale across Delaware. As your
              authorized dealer, we back every cart with factory warranties, financing, statewide
              delivery, and certified service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/inventory">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100"
                >
                  Browse Full Inventory
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why buy */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Why Buy Your Golf Cart in Delaware From Us
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Delaware Golf Carts is the state's authorized source for new Denago and Evolution
                electric golf carts, with full support from sale to service.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {sellingPoints.map((point, index) => (
                <Card key={index} className="text-center shadow-md">
                  <CardContent className="pt-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-orange/10 mb-4">
                      <point.icon className="w-6 h-6 text-theme-orange" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{point.title}</h3>
                    <p className="text-sm text-gray-600">{point.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Brands */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Brands We Sell in Delaware
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Denago Golf Carts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Street-legal, off-road, and utility Denago EV models from $8,495 to $15,000.
                  </p>
                  <Link href="/denago-golf-carts-delaware">
                    <Button className="bg-theme-primary hover:bg-blue-800 text-white">
                      Shop Denago Carts
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">Evolution Golf Carts</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    The Evolution Classic 4 Pro — a 4-passenger lithium cart starting at $6,995.
                  </p>
                  <Link href="/evolution-classic-4-pro-delaware">
                    <Button className="bg-theme-primary hover:bg-blue-800 text-white">
                      Shop Evolution Carts
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Models for sale */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Carts For Sale in Delaware
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                A selection of the new electric golf carts available now. Availability varies — call
                1-844-844-6638 to confirm current stock and pricing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {salesModels.map((model, index) => (
                <Card
                  key={index}
                  className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  {model.image && (
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={model.image}
                        alt={`${model.name} for sale at Delaware Golf Carts`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-theme-orange text-white font-bold">
                          {model.category}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white text-gray-900 font-bold">
                          ${model.price.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                  )}
                  <CardHeader>
                    {!model.image && (
                      <div className="flex items-center justify-between mb-2">
                        <Badge className="bg-theme-orange text-white font-bold">
                          {model.category}
                        </Badge>
                        <Badge className="bg-gray-100 text-gray-900 font-bold">
                          ${model.price.toLocaleString()}
                        </Badge>
                      </div>
                    )}
                    <CardTitle className="text-xl text-gray-900">{model.name}</CardTitle>
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 pt-2">
                      <div>
                        <span className="block font-semibold text-gray-900">{model.seats}</span>
                        Seats
                      </div>
                      <div>
                        <span className="block font-semibold text-gray-900">{model.topSpeed}</span>
                        Top Speed
                      </div>
                      <div>
                        <span className="block font-semibold text-gray-900">{model.range}</span>
                        Range
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Link href={model.href}>
                      <Button
                        variant="outline"
                        className="w-full border-theme-primary text-theme-primary hover:bg-theme-primary hover:text-white"
                      >
                        View {model.brand} Details
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/inventory">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  See Full Inventory
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Sales in Delaware — FAQ
              </h2>
            </div>
            <div className="space-y-6">
              {salesFaqs.map((faq, index) => (
                <Card key={index} className="shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-900">{faq.q}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{faq.a}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-theme-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Buy Your Golf Cart in Delaware?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Talk to our team about models, pricing, financing, and statewide delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100"
                >
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
