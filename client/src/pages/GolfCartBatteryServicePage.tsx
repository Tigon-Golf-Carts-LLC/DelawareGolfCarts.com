import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BatteryCharging, Phone, Wrench, Truck, Gauge, MapPin } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

const SITE = "https://delawaregolfcarts.com";

const services = [
  {
    icon: BatteryCharging,
    title: "Battery Testing & Replacement",
    text: "Diagnostics, charging-system checks, and replacement batteries for lead-acid and lithium golf cart packs.",
  },
  {
    icon: Wrench,
    title: "Maintenance Packages",
    text: "Seasonal tune-ups covering batteries, connections, tires, brakes, and electrical systems to keep your cart reliable.",
  },
  {
    icon: Truck,
    title: "Mobile & Coastal Service",
    text: "On-site battery service options across coastal Delaware, from Lewes and Rehoboth Beach down to Bethany Beach and Fenwick.",
  },
  {
    icon: Gauge,
    title: "Performance & Range Checks",
    text: "We test real-world range and charging health so your cart is ready for the summer season.",
  },
];

const batteryFaqs = [
  {
    q: "Do you offer golf cart battery service near Bethany Beach and Rehoboth Beach?",
    a: "Yes. Delaware Golf Carts provides battery testing, replacement, and maintenance for golf carts throughout coastal Delaware, including Bethany Beach, Rehoboth Beach, Lewes, Selbyville, and the surrounding beach communities. Call 1-844-844-6638 to schedule.",
  },
  {
    q: "How long do golf cart batteries last?",
    a: "Battery life depends on the chemistry and how the cart is used. Quality lead-acid packs commonly last several years with proper charging and maintenance, while lithium batteries typically last longer. We test your pack and explain your options before recommending any replacement.",
  },
  {
    q: "Can you replace lead-acid batteries with lithium?",
    a: "In many cases, yes. Converting from lead-acid to lithium can improve range, charging speed, and weight. Suitability depends on your specific cart and charger — contact us and we'll let you know what's possible for your model.",
  },
  {
    q: "How much does golf cart battery service cost?",
    a: "Cost depends on the service needed and the battery type your cart uses, so we provide a quote after testing. Call 1-844-844-6638 or contact us for current pricing on battery replacement and maintenance packages.",
  },
];

export default function GolfCartBatteryServicePage() {
  return (
    <>
      <BlogSEO
        title="Golf Cart Battery Service in Delaware | Replacement & Maintenance"
        description="Golf cart battery service in coastal Delaware — testing, replacement & maintenance for lead-acid and lithium carts in Bethany Beach, Rehoboth Beach & beyond. Call 1-844-844-6638."
        canonicalUrl={`${SITE}/golf-cart-battery-service-delaware`}
        image="/attached_assets/DENAGONEVCITY_1751893047472_1753135231313.jpg"
        imageAlt="Golf cart battery service and maintenance in Delaware"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              serviceType: "Golf Cart Battery Service",
              provider: {
                "@type": "AutoRepair",
                name: "Delaware Golf Carts",
                telephone: "+1-844-844-6638",
                url: `${SITE}/golf-cart-battery-service-delaware`,
              },
              areaServed: { "@type": "State", name: "Delaware" },
              description:
                "Golf cart battery testing, replacement, and maintenance for lead-acid and lithium carts throughout coastal Delaware, including Bethany Beach and Rehoboth Beach.",
            },
            {
              "@type": "FAQPage",
              mainEntity: batteryFaqs.map((f) => ({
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
                  name: "Golf Cart Battery Service",
                  item: `${SITE}/golf-cart-battery-service-delaware`,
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
          style={getHeroBackgroundStyle("services")}
        >
          <div className="max-w-7xl mx-auto text-center">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              DELAWARE GOLF CART BATTERY SERVICE
            </Badge>
            <h1 className="text-5xl font-bold mb-6">Golf Cart Battery Service in Delaware</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Testing, replacement, and maintenance for lead-acid and lithium golf cart batteries —
              serving coastal Delaware and beach communities from Lewes and Rehoboth Beach to
              Bethany Beach and Fenwick Island.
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
                  Schedule Service
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Battery &amp; Maintenance Services
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Whether your cart needs a quick battery test or a full seasonal tune-up, our
                experienced technicians keep electric golf carts running reliably through Delaware's
                busy summer season.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="text-center shadow-md">
                  <CardContent className="pt-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-theme-orange/10 mb-4">
                      <service.icon className="w-6 h-6 text-theme-orange" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Coastal service area */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Serving Coastal Delaware's Beach Communities
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Salt air and heavy summer use are hard on golf cart batteries. We provide battery
                service across the Delaware beaches and surrounding towns.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { name: "Rehoboth Beach", url: "/rehoboth-beach-golf-carts" },
                { name: "Bethany Beach", url: "/bethany-beach-golf-carts" },
                { name: "Lewes", url: "/lewes-golf-carts" },
                { name: "Selbyville", url: "/selbyville-golf-carts" },
                { name: "South Bethany", url: "/south-bethany-golf-carts" },
                { name: "Ocean View", url: "/ocean-view-golf-carts" },
                { name: "Millsboro", url: "/millsboro-golf-carts" },
                { name: "Sussex County", url: "/sussex-county-golf-carts" },
              ].map((place) => (
                <Link key={place.url} href={place.url}>
                  <Card className="shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <CardContent className="flex items-center p-4">
                      <MapPin className="w-5 h-5 text-theme-orange mr-2 flex-shrink-0" />
                      <span className="text-gray-800 font-semibold text-sm">{place.name}</span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Battery Service — FAQ
              </h2>
            </div>
            <div className="space-y-6">
              {batteryFaqs.map((faq, index) => (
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
            <h2 className="text-4xl font-bold mb-4">Need Golf Cart Battery Service in Delaware?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Get your cart tested and ready for the season. Call for a quote on battery replacement
              and maintenance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/services">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-theme-primary border-white hover:bg-gray-100"
                >
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
