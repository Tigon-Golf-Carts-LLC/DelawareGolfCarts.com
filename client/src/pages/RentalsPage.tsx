
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BlogSEO from "@/components/BlogSEO";
import { Check, Phone, Users, Car } from "lucide-react";
import { Link } from "wouter";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

const SITE = "https://delawaregolfcarts.com";

const rentalFaqs = [
  {
    q: "Do you offer golf cart rentals by the week in Delaware?",
    a: "Yes. Weekly golf cart rentals are our most popular option for Delaware vacationers, with significant savings over the daily rate. A 4-passenger cart rents for $1,050 per week and a 6-passenger for $1,400 per week, fully charged and delivered to your stay.",
  },
  {
    q: "Can I rent a beach golf cart in Bethany Beach or other coastal towns?",
    a: "Absolutely. We deliver beach golf cart rentals throughout coastal Delaware including Bethany Beach, Rehoboth Beach, Lewes, Dewey Beach, Fenwick Island, and South Bethany. All rentals are street-legal with seat belts so you can cruise neighborhood streets to the beach.",
  },
  {
    q: "Do you offer seasonal golf cart rentals in Delaware?",
    a: "Yes. Our monthly rentals are ideal for seasonal residents and long stays, starting at $2,800 per month for a 4-passenger cart — a savings of over 60% versus the daily rate. For full-season or multi-month needs, ask about extended seasonal pricing.",
  },
  {
    q: "Are your rental golf carts street legal?",
    a: "All of our rental golf carts are street legal with seat belts, lights, and the safety equipment required for low-speed vehicles, so you can legally drive them on Delaware neighborhood roads posted 35 mph or less.",
  },
  {
    q: "Do you deliver and pick up rental golf carts?",
    a: "Yes. We deliver fully charged carts directly to your home, rental property, resort, or event venue and pick them up at the end of your term. A delivery fee of $6/mile applies; the first several miles may be included depending on location.",
  },
  {
    q: "How much does it cost to rent a golf cart in Delaware?",
    a: "Rentals start at $245 for a single day. Multi-day, weekly, and monthly terms lower your daily rate significantly — weekly rentals save up to 38% and monthly rentals up to 61% compared with the daily price. See the full pricing for 4-seater, 6-seater, and utility carts above.",
  },
];

export default function RentalsPage() {
  const rentalFeatures = [
    "Street legal with seat belts",
    "Flexible pickup and return",
    "Fully charged and ready to go",
    "Insurance coverage included",
    "24/7 customer support",
    "No hidden fees"
  ];

  const fourSeaterPlans = [
    {
      title: "Daily Rental",
      description: "When you just need one day.",
      price: 245,
      duration: "1 day",
      renewal: "Renews at $245/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      title: "3 Day Rental", 
      description: "When you need a few days",
      price: 685,
      duration: "3 days",
      renewal: "Renews at $228.34/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 6.8%"
    },
    {
      title: "Weekly Rental",
      description: "When you need a week of fun.",
      price: 1050,
      duration: "7 days",
      renewal: "Renews at $150/daily term", 
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 38.7%"
    },
    {
      title: "Monthly Rental",
      description: "When you need a month to explore.",
      price: 2800,
      duration: "30 days",
      renewal: "Renews at $94/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 61.6%"
    }
  ];

  const sixSeaterPlans = [
    {
      title: "Daily Rental",
      description: "When you just need one day.",
      price: 295,
      duration: "1 day",
      renewal: "Renews at $295/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      title: "3 Day Rental",
      description: "When you need a few days",
      price: 735,
      duration: "3 days",
      renewal: "Renews at $245/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 16.9%"
    },
    {
      title: "Weekly Rental",
      description: "When you need a week of fun.",
      price: 1400,
      duration: "7 days",
      renewal: "Renews at $200/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 32.2%"
    },
    {
      title: "Monthly Rental",
      description: "When you need a month to explore.",
      price: 3500,
      duration: "30 days",
      renewal: "Renews at $116.67/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 60.4%"
    }
  ];

  const utilityPlans = [
    {
      title: "Daily Rental",
      description: "When you just need one day.",
      price: 245,
      duration: "1 day",
      renewal: "Renews at $245/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      title: "3 Day Rental",
      description: "When you need a few days",
      price: 685,
      duration: "3 days",
      renewal: "Renews at $228.34/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 6.8%"
    },
    {
      title: "Weekly Rental",
      description: "When you need a week of fun.",
      price: 1050,
      duration: "7 days",
      renewal: "Renews at $150/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 38.7%"
    },
    {
      title: "Monthly Rental",
      description: "When you need a month to explore.",
      price: 2800,
      duration: "30 days",
      renewal: "Renews at $94/daily term",
      delivery: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 61.6%"
    }
  ];

  const RentalSection = ({ title, icon, plans, subtitle }: { title: string; icon: any; plans: any[]; subtitle: string }) => (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            {icon}
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          </div>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <Badge className="bg-theme-orange text-white text-xs px-3 py-1 mb-4">
                    {plan.badge}
                  </Badge>
                  <h3 className="text-xl font-bold mb-2">{plan.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>

                  {plan.savings && (
                    <div className="bg-green-100 border border-green-300 rounded-full px-3 py-1 text-green-700 text-sm font-medium mb-4">
                      {plan.savings}
                    </div>
                  )}

                  <div className="text-4xl font-bold text-theme-primary mb-2">
                    ${plan.price.toLocaleString()}
                  </div>
                  <div className="text-gray-600 text-sm mb-4">{plan.duration}*</div>

                  <div className="text-xs text-gray-500 mb-4">
                    <div>{plan.renewal}*</div>
                    <div>{plan.delivery}*</div>
                  </div>
                </div>

                <a href="tel:1-844-844-6638">
                  <Button className="w-full bg-theme-orange hover:bg-orange-600 text-white">
                    <Phone className="w-4 h-4 mr-2" />
                    RESERVE TODAY
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <BlogSEO
        title="Delaware Golf Cart Rentals | Daily, Weekly & Seasonal | Delaware Golf Carts"
        description="Delaware golf cart rentals delivered statewide. Rent street-legal carts daily, weekly, or seasonal with insurance and delivery to Rehoboth Beach, Bethany Beach, Lewes & beyond. Call 1-844-844-6638."
        canonicalUrl={`${SITE}/rentals`}
        image="/attached_assets/generated_images/blog-de-rentals-guide.png"
        imageAlt="Family riding a street-legal electric golf cart rental on a Delaware coastal street"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Golf Cart Rentals",
              serviceType: "Golf cart rental",
              provider: {
                "@type": "AutoDealer",
                name: "Delaware Golf Carts",
                telephone: "+1-844-844-6638",
                url: SITE,
              },
              areaServed: [
                { "@type": "State", name: "Delaware" },
                { "@type": "City", name: "Rehoboth Beach" },
                { "@type": "City", name: "Bethany Beach" },
                { "@type": "City", name: "Lewes" },
                { "@type": "City", name: "Dewey Beach" },
                { "@type": "City", name: "Fenwick Island" },
                { "@type": "City", name: "South Bethany" },
              ],
              description:
                "Daily, weekly, and seasonal street-legal golf cart rentals delivered throughout Delaware.",
              url: `${SITE}/rentals`,
            },
            {
              "@type": "FAQPage",
              mainEntity: rentalFaqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white bg-cover bg-center bg-no-repeat" style={getHeroBackgroundStyle("rentals")}>
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Delaware Golf Cart Rentals
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Rent premium street-legal electric golf carts throughout Delaware — from Rehoboth Beach and Bethany Beach to Lewes and beyond. Daily, weekly, and seasonal options perfect for vacations, events, and special occasions.
            </p>
            <a href="tel:1-844-844-6638">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                Call 1-844-844-6638
              </Button>
            </a>
          </div>
        </section>

        {/* Why Choose Our Rentals Section */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-8 text-gray-900">
                Why Choose Delaware Golf Cart Rentals?
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
              {rentalFeatures.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Seater Plans */}
        <RentalSection 
          title="4 Seater Golf Cart Rental Plans"
          icon={<Users className="w-8 h-8 text-blue-600" />}
          plans={fourSeaterPlans}
          subtitle="Choose the perfect rental duration for your needs"
        />

        {/* 6 Seater Plans */}
        <RentalSection 
          title="6 Seater Golf Cart Rental Plans"
          icon={<Users className="w-8 h-8 text-blue-600" />}
          plans={sixSeaterPlans}
          subtitle="Choose the perfect rental duration for your needs"
        />

        {/* Utility Plans */}
        <RentalSection 
          title="Utility Golf Cart Rental Plans"
          icon={<Car className="w-8 h-8 text-blue-600" />}
          plans={utilityPlans}
          subtitle="Choose the perfect rental duration for your needs"
        />

        {/* Rental Options by Duration */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Rental Options by Duration
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Whether you need a cart for an afternoon or the whole season, we have a Delaware
                rental term that fits.
              </p>
            </div>

            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-theme-primary mb-3">
                  Daily Golf Cart Rentals in Delaware
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Need a cart for a single day? Daily golf cart rentals are perfect for weddings,
                  family reunions, golf outings, and quick beach trips. Carts arrive fully charged
                  and street legal, starting at $245/day for a 4-passenger cart. We deliver across
                  Delaware including Rehoboth Beach, Dewey Beach, and Lewes.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-theme-primary mb-3">
                  Weekly Golf Cart Rentals in Delaware
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Booking a beach week? A golf cart rental by the week in Delaware is the most
                  popular choice for vacationers, with weekly rates saving up to 38% over the daily
                  price. Cruise to the boardwalk, restaurants, and the sand in Bethany Beach,
                  Fenwick Island, and South Bethany — we deliver right to your rental property.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-theme-primary mb-3">
                  Seasonal & Monthly Golf Cart Rentals in Delaware
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Seasonal residents and snowbirds love our monthly and seasonal golf cart rentals,
                  starting at $2,800/month — a savings of more than 60% versus daily pricing. It's
                  the easy way to enjoy a cart all summer without the commitment of buying. Prefer a
                  longer-term commitment with the option to own?{" "}
                  <Link href="/golf-cart-lease" className="text-theme-orange underline font-medium">
                    Explore our golf cart lease options
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rentals by Beach Town */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Golf Cart Rentals by Delaware Beach Town
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                We deliver street-legal golf cart rentals throughout coastal Sussex County. Pick your
                town for delivery details, or call us to reserve your cart.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-theme-primary">
                    Bethany Beach Golf Cart Rentals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    A favorite in the Quiet Resorts, Bethany Beach is made for cruising. We deliver
                    fully charged, street-legal carts right to your rental home so you can roll to
                    the boardwalk, the bandstand, and dinner along Garfield Parkway without hunting
                    for parking. Weekly rentals are the most popular choice for beach-week families.
                  </p>
                  <Link
                    href="/bethany-beach-golf-carts"
                    className="text-theme-orange underline font-medium"
                  >
                    Bethany Beach golf carts &amp; service area →
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-theme-primary">
                    Rehoboth Beach Golf Cart Rentals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    In the Nation's Summer Capital, a golf cart is the easy way to skip the parking
                    crunch and get from your stay to the boardwalk, Tanger Outlets, and the
                    restaurants downtown. We deliver daily, weekly, and seasonal rentals throughout
                    Rehoboth Beach and neighboring Dewey Beach.
                  </p>
                  <Link
                    href="/rehoboth-beach-golf-carts"
                    className="text-theme-orange underline font-medium"
                  >
                    Rehoboth Beach golf carts &amp; service area →
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-theme-primary">
                    Lewes Golf Cart Rentals
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Explore the First Town in the First State on two charged batteries. A rental cart
                    is a charming way to move between historic downtown Lewes, Lewes Beach, and Cape
                    Henlopen State Park. We deliver street-legal carts to homes and rental properties
                    across Lewes.
                  </p>
                  <Link
                    href="/lewes-golf-carts"
                    className="text-theme-orange underline font-medium"
                  >
                    Lewes golf carts &amp; service area →
                  </Link>
                </CardContent>
              </Card>
            </div>

            <p className="text-gray-700 leading-relaxed text-center mt-10 max-w-3xl mx-auto">
              We also deliver golf cart rentals to{" "}
              <Link href="/dewey-beach-golf-carts" className="text-theme-orange underline">
                Dewey Beach
              </Link>
              ,{" "}
              <Link href="/fenwick-island-golf-carts" className="text-theme-orange underline">
                Fenwick Island
              </Link>
              ,{" "}
              <Link href="/south-bethany-golf-carts" className="text-theme-orange underline">
                South Bethany
              </Link>
              , and communities across Sussex County. Don't see your town?{" "}
              <a href="tel:1-844-844-6638" className="text-theme-orange underline font-medium">
                Call 1-844-844-6638
              </a>{" "}
              to check delivery.
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">
              Golf Cart Rental FAQs
            </h2>
            <div className="space-y-6">
              {rentalFaqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className="text-xl font-semibold text-theme-primary mb-2">{faq.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Need Help Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">
              Need Help Choosing?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Our friendly team is here to help you select the perfect golf cart rental for your needs. Whether it's for a special event, vacation, or business use, we have the right cart at the right price.
            </p>
            <a href="tel:1-844-844-6638">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                Call Now 1-844-844-6638
              </Button>
            </a>
          </div>
        </section>

        {/* Footer Disclaimer */}
        <section className="py-8 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-sm text-gray-500">
              * All prices subject to availability and terms of service. Delivery fee applies for locations beyond 10 miles.<br />
              Rental periods are calculated in 24-hour increments. Early returns do not qualify for refunds.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
