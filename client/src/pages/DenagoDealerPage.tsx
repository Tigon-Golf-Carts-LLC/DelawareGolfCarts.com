import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Phone, Shield, Award, Wrench } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

import denagoEvCityImage from "@assets/DENAGONEVCITY_1751893047472_1753135231313.jpg";
import denagoEvNomadImage from "@assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg";
import denagoEvNomadXlImage from "@assets/DENAGONEVNOMADXL_1751893047472_1753135231313.jpg";
import denagoEvRoverXlImage from "@assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg";
import denagoEvRoverXl6Image from "@assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg";
import denagoEvRoverXxlImage from "@assets/DENAGONEVROVERXXL_1751893047473_1753135231313.jpg";

const SITE = "https://delawaregolfcarts.com";

const denagoModels = [
  {
    name: "DENAGO EV City",
    image: denagoEvCityImage,
    category: "Street Legal",
    price: 15000,
    seats: 2,
    range: "40 miles",
    topSpeed: "25 mph",
  },
  {
    name: "DENAGO EV Nomad",
    image: denagoEvNomadImage,
    category: "Off-Road",
    price: 8495,
    seats: 2,
    range: "35 miles",
    topSpeed: "20 mph",
  },
  {
    name: "DENAGO EV Nomad XL",
    image: denagoEvNomadXlImage,
    category: "Off-Road",
    price: 8495,
    seats: 4,
    range: "35 miles",
    topSpeed: "20 mph",
  },
  {
    name: "DENAGO EV Rover XL",
    image: denagoEvRoverXlImage,
    category: "Utility",
    price: 9995,
    seats: 2,
    range: "45 miles",
    topSpeed: "25 mph",
  },
  {
    name: "DENAGO EV Rover XL6",
    image: denagoEvRoverXl6Image,
    category: "Utility",
    price: 11995,
    seats: 6,
    range: "40 miles",
    topSpeed: "25 mph",
  },
  {
    name: "DENAGO EV Rover XXL",
    image: denagoEvRoverXxlImage,
    category: "Utility",
    price: 11995,
    seats: 4,
    range: "40 miles",
    topSpeed: "25 mph",
  },
];

const denagoFaqs = [
  {
    q: "Are you an authorized Denago golf cart dealer in Delaware?",
    a: "Yes. Delaware Golf Carts is an authorized Denago dealer serving Sussex County and the entire state. We sell new Denago EV models with factory warranties, stock genuine parts, and provide certified service.",
  },
  {
    q: "Which Denago golf cart models do you carry?",
    a: "We carry the Denago EV lineup including the street-legal EV City, the off-road EV Nomad and Nomad XL, and the utility Rover XL, Rover XL6, and Rover XXL. Availability varies, so call 1-844-844-6638 to confirm current stock.",
  },
  {
    q: "How much do Denago golf carts cost in Delaware?",
    a: "Denago EV models at Delaware Golf Carts range from $8,495 for the EV Nomad up to $15,000 for the street-legal EV City. Pricing depends on model, configuration, and accessories — contact us for an exact quote.",
  },
  {
    q: "Do you deliver and service Denago golf carts across Delaware?",
    a: "Yes. We deliver Denago golf carts throughout Delaware, from Rehoboth Beach and Lewes to Georgetown and Seaford, and our certified technicians handle warranty work, maintenance, and repairs on every model we sell.",
  },
];

export default function DenagoDealerPage() {
  const advantages = [
    "Authorized Denago EV dealer",
    "Factory warranties on all new models",
    "Genuine Denago parts in stock",
    "Certified service technicians",
    "Statewide delivery across Delaware",
    "Trade-in and financing options",
  ];

  return (
    <>
      <BlogSEO
        title="Authorized Denago Golf Cart Dealer in Delaware | Delaware Golf Carts"
        description="Delaware Golf Carts is an authorized Denago golf cart dealer in Delaware. Shop the Denago EV City, Nomad, and Rover lineup with factory warranties, genuine parts & certified service. Call 1-844-844-6638."
        canonicalUrl={`${SITE}/denago-golf-carts-delaware`}
        image="/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"
        imageAlt="Denago EV City street-legal golf cart available at Delaware Golf Carts"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AutoDealer",
              name: "Delaware Golf Carts",
              telephone: "+1-844-844-6638",
              url: `${SITE}/denago-golf-carts-delaware`,
              areaServed: { "@type": "State", name: "Delaware" },
              brand: { "@type": "Brand", name: "Denago" },
              description:
                "Authorized Denago golf cart dealer in Delaware offering Denago EV sales, genuine parts, and certified service.",
            },
            {
              "@type": "ItemList",
              name: "Denago Golf Cart Models",
              itemListElement: denagoModels.map((m, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Product",
                  name: m.name,
                  category: m.category,
                  brand: { "@type": "Brand", name: "Denago" },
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
              mainEntity: denagoFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section
          className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white bg-cover bg-center bg-no-repeat"
          style={getHeroBackgroundStyle("denago")}
        >
          <div className="max-w-7xl mx-auto text-center">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              AUTHORIZED DENAGO DEALER
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              Denago Golf Cart Dealer in Delaware
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Delaware Golf Carts is your authorized Denago dealer for Sussex County and the entire
              First State. Shop the full Denago EV lineup — street-legal, off-road, and utility
              models — backed by factory warranties, genuine parts, and certified service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/denago">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100"
                >
                  View Full Denago Lineup
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why buy from us */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Your Authorized Denago Dealer in Delaware
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Buying from an authorized dealer means your Denago golf cart is covered by the
                manufacturer warranty and serviced by technicians trained on the brand.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              {advantages.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Models */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Denago Golf Cart Models We Carry
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                From the street-legal EV City to the hard-working Rover utility series, here's the
                Denago EV lineup available at Delaware Golf Carts.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {denagoModels.map((model, index) => (
                <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative h-56 overflow-hidden">
                    <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-theme-orange text-white font-bold">{model.category}</Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white text-gray-900 font-bold">
                        ${model.price.toLocaleString()}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-gray-900">{model.name}</CardTitle>
                    <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 pt-2">
                      <div>
                        <span className="block font-semibold text-gray-900">{model.seats}</span>
                        Seats
                      </div>
                      <div>
                        <span className="block font-semibold text-gray-900">{model.range}</span>
                        Range
                      </div>
                      <div>
                        <span className="block font-semibold text-gray-900">{model.topSpeed}</span>
                        Top Speed
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <a href="tel:1-844-844-6638">
                      <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white">
                        <Phone className="w-4 h-4 mr-2" />
                        Check Availability
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="text-sm text-gray-500 text-center mt-8 max-w-3xl mx-auto">
              Prices shown are starting MSRP and are subject to change and availability. Contact us
              for current pricing and in-stock models.
            </p>
          </div>
        </section>

        {/* Trust strip */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Award className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Authorized Dealer</h3>
              <p className="text-gray-600">
                New Denago EV models sold with full manufacturer warranties.
              </p>
            </div>
            <div>
              <Wrench className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Certified Service</h3>
              <p className="text-gray-600">
                Factory-style maintenance and repairs by trained technicians.
              </p>
            </div>
            <div>
              <Shield className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Genuine Parts</h3>
              <p className="text-gray-600">
                Authentic Denago parts and accessories kept in stock.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">
              Denago Dealer FAQs
            </h2>
            <div className="space-y-6">
              {denagoFaqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className="text-xl font-semibold text-theme-primary mb-2">{faq.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-theme-primary text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Shop Denago Golf Carts in Delaware</h2>
            <p className="text-xl mb-8">
              Call our team to check current Denago inventory, get a quote, or schedule a test drive
              anywhere in Sussex County.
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
                  className="bg-white text-theme-primary border-white hover:bg-gray-100"
                >
                  Request a Quote
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
