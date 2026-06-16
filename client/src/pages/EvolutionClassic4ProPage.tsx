import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Phone, Shield, Award, Wrench, Gauge, BatteryCharging, Users } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

import classic4ProImage from "@assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg";

const SITE = "https://delawaregolfcarts.com";
const PRICE = 6995;

const specs = [
  { icon: <Users className="w-6 h-6" />, label: "Seating", value: "4 Passengers" },
  { icon: <Gauge className="w-6 h-6" />, label: "Top Speed", value: "20 mph" },
  { icon: <BatteryCharging className="w-6 h-6" />, label: "Range", value: "35 miles" },
  { icon: <BatteryCharging className="w-6 h-6" />, label: "Battery", value: "48V Lithium" },
  { icon: <BatteryCharging className="w-6 h-6" />, label: "Charge Time", value: "4-6 hours" },
  { icon: <Shield className="w-6 h-6" />, label: "Payload", value: "550 lbs" },
];

const features = [
  "Professional Package",
  "Enhanced Features",
  "4-Passenger Seating",
  "Pro Styling",
  "48V Lithium Battery",
  "Classic, Time-Tested Design",
];

const classic4ProFaqs = [
  {
    q: "Where can I buy the Evolution Classic 4 Pro in Delaware?",
    a: "Delaware Golf Carts is an authorized Evolution dealer carrying the Evolution Classic 4 Pro for customers across Delaware. Call 1-844-844-6638 to confirm current availability and schedule a test drive.",
  },
  {
    q: "How much does the Evolution Classic 4 Pro cost?",
    a: "The Evolution Classic 4 Pro starts at $6,995 at Delaware Golf Carts. Final pricing depends on accessories, delivery, and configuration — contact us for an exact quote.",
  },
  {
    q: "What are the Evolution Classic 4 Pro specifications?",
    a: "The Classic 4 Pro seats 4 passengers, reaches a top speed of 20 mph, offers about 35 miles of range on a 48V lithium battery, charges in 4-6 hours, and carries a 550 lb payload.",
  },
  {
    q: "Does Delaware Golf Carts service the Evolution Classic 4 Pro?",
    a: "Yes. As an authorized Evolution dealer, our certified technicians provide warranty work, maintenance, and repairs on the Classic 4 Pro, with genuine Evolution parts in stock.",
  },
];

export default function EvolutionClassic4ProPage() {
  return (
    <>
      <BlogSEO
        title="Evolution Classic 4 Pro Dealer in Delaware | Delaware Golf Carts"
        description="Buy the Evolution Classic 4 Pro in Delaware from an authorized Evolution dealer. 4-passenger, 48V lithium, 20 mph, starting at $6,995. Factory warranty & certified service. Call 1-844-844-6638."
        canonicalUrl={`${SITE}/evolution-classic-4-pro-delaware`}
        image="/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg"
        imageAlt="Evolution Classic 4 Pro electric golf cart available at Delaware Golf Carts"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Product",
              name: "Evolution Classic 4 Pro",
              category: "Golf Cart",
              brand: { "@type": "Brand", name: "Evolution" },
              description:
                "Professional 4-passenger Evolution Classic 4 Pro electric golf cart with a 48V lithium battery, sold and serviced by Delaware Golf Carts.",
              image: `${SITE}/attached_assets/EVOLUTIONCLASSIC4PRO_1751893115780_1753135231314.jpg`,
              offers: {
                "@type": "Offer",
                price: PRICE,
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                url: `${SITE}/evolution-classic-4-pro-delaware`,
                seller: {
                  "@type": "AutoDealer",
                  name: "Delaware Golf Carts",
                  telephone: "+1-844-844-6638",
                  areaServed: { "@type": "State", name: "Delaware" },
                },
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: classic4ProFaqs.map((f) => ({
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
          style={getHeroBackgroundStyle("evolution")}
        >
          <div className="max-w-7xl mx-auto text-center">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              AUTHORIZED EVOLUTION DEALER
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              Evolution Classic 4 Pro Dealer in Delaware
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              The Evolution Classic 4 Pro pairs timeless golf cart styling with a professional
              package and modern lithium power. Buy yours from Delaware Golf Carts — your authorized
              Evolution dealer serving all of Delaware.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/evolution">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100"
                >
                  View Full Evolution Lineup
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Overview + image */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={classic4ProImage}
                alt="Evolution Classic 4 Pro electric golf cart"
                className="rounded-xl shadow-2xl w-full"
              />
              <div className="absolute top-4 right-4 bg-white text-gray-900 px-4 py-2 rounded-lg font-bold shadow">
                Starting at ${PRICE.toLocaleString()}
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Why Buyers Choose the Classic 4 Pro
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A favorite for families and communities, the Classic 4 Pro seats four on a
                dependable 48V lithium platform with the upgraded Pro package. It's an ideal pick for
                neighborhood cruising, beach trips, and getting around Delaware's coastal towns.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-theme-orange mr-3 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Specs */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Evolution Classic 4 Pro Specifications
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Real specs for the Classic 4 Pro as sold at Delaware Golf Carts.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {specs.map((spec, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <div className="flex justify-center text-theme-orange mb-3">{spec.icon}</div>
                    <div className="text-sm text-gray-500">{spec.label}</div>
                    <div className="text-lg font-bold text-gray-900">{spec.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Award className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Authorized Dealer</h3>
              <p className="text-gray-600">
                New Evolution carts sold with full manufacturer warranties.
              </p>
            </div>
            <div>
              <Wrench className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Certified Service</h3>
              <p className="text-gray-600">
                Trained technicians for warranty work, maintenance, and repairs.
              </p>
            </div>
            <div>
              <Shield className="w-14 h-14 text-theme-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Genuine Parts</h3>
              <p className="text-gray-600">Authentic Evolution parts and accessories in stock.</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">
              Evolution Classic 4 Pro FAQs
            </h2>
            <div className="space-y-6">
              {classic4ProFaqs.map((faq, index) => (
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
            <h2 className="text-4xl font-bold mb-6">Get the Classic 4 Pro in Delaware</h2>
            <p className="text-xl mb-8">
              Call to confirm availability, request a quote, or schedule a test drive anywhere in
              Delaware.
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
