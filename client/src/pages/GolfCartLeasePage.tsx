import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Check, Phone, CalendarClock, Building2, Wallet, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import BlogSEO from "@/components/BlogSEO";
import { useToast } from "@/hooks/use-toast";
import { contactFormSchema, type ContactForm } from "@shared/schema";

const SITE = "https://delawaregolfcarts.com";

const leaseBenefits = [
  "Lower upfront cost than buying outright",
  "Predictable fixed monthly payments",
  "Maintenance and service plans available",
  "Flexible terms for personal or business use",
  "Upgrade to a newer model at lease end",
  "Street-legal DENAGO & EVOLUTION models",
];

const leaseTerms = [
  {
    icon: <CalendarClock className="w-8 h-8" />,
    title: "12-Month Lease",
    blurb: "Short-term flexibility for seasonal residents and businesses.",
    points: ["Ideal for seasonal use", "Lowest commitment", "Service add-ons available"],
  },
  {
    icon: <Wallet className="w-8 h-8" />,
    title: "24-Month Lease",
    blurb: "Our most popular term — the best balance of payment and flexibility.",
    points: ["Lower monthly payment", "Most popular choice", "End-of-term upgrade option"],
    featured: true,
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "36-Month Lease",
    blurb: "Lowest monthly payment for long-term personal or fleet use.",
    points: ["Lowest monthly payment", "Great for fleets & resorts", "Lease-to-own options"],
  },
];

const leaseFaqs = [
  {
    q: "What is a golf cart lease?",
    a: "A golf cart lease lets you drive a new DENAGO or EVOLUTION electric cart for a fixed monthly payment over a set term instead of paying the full purchase price upfront. At the end of the term you can return the cart, upgrade to a newer model, or apply lease-to-own options where available.",
  },
  {
    q: "How long are your golf cart lease terms in Delaware?",
    a: "We offer 12-, 24-, and 36-month lease terms. Shorter terms suit seasonal residents and short-term needs, while longer terms deliver the lowest monthly payment for full-time personal use or business fleets.",
  },
  {
    q: "Is it better to lease or buy a golf cart?",
    a: "Leasing makes sense if you want a lower upfront cost, predictable payments, and the ability to upgrade to a newer model. Buying is better if you plan to keep the cart long-term. If you would rather purchase, see our financing options for affordable monthly payments on a cart you own.",
  },
  {
    q: "Can businesses and resorts lease golf carts in Delaware?",
    a: "Yes. Lease terms are popular with resorts, campgrounds, HOAs, and businesses that need a reliable fleet without a large capital outlay. Ask us about multi-cart fleet leasing and maintenance packages.",
  },
  {
    q: "Do you offer lease-to-own golf carts?",
    a: "Lease-to-own options are available on select terms, letting your lease payments work toward eventual ownership. Contact our team for current lease-to-own availability and terms.",
  },
  {
    q: "What is included in a golf cart lease?",
    a: "Every lease includes a street-legal DENAGO or EVOLUTION cart and access to our certified service team. Maintenance and service plans can be added so your payment covers upkeep throughout the term.",
  },
];

export default function GolfCartLeasePage() {
  const { toast } = useToast();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      interest: "sales",
      message: "",
    },
  });

  const leaseMutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error || "Failed to submit lease request");
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Lease request sent!",
        description: "Our team will contact you with lease pricing shortly.",
      });
      form.reset();
    },
    onError: (err: Error) => {
      toast({
        title: "Something went wrong",
        description: err.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactForm) => leaseMutation.mutate(data);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Golf Cart Leasing",
        serviceType: "Golf cart lease",
        provider: {
          "@type": "AutoDealer",
          name: "Delaware Golf Carts",
          telephone: "+1-844-844-6638",
          areaServed: "Delaware",
          url: SITE,
        },
        areaServed: { "@type": "State", name: "Delaware" },
        description:
          "Flexible 12, 24, and 36-month golf cart leases on street-legal DENAGO and EVOLUTION electric carts throughout Delaware.",
        url: `${SITE}/golf-cart-lease`,
      },
      {
        "@type": "FAQPage",
        mainEntity: leaseFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <BlogSEO
        title="Golf Cart Lease Delaware: Flexible Lease Terms & Pricing"
        description="Lease a street-legal DENAGO or EVOLUTION golf cart in Delaware. Flexible 12, 24 & 36-month terms, low monthly payments, fleet & lease-to-own options. Get a quote."
        canonicalUrl={`${SITE}/golf-cart-lease`}
        image="/attached_assets/generated_images/blog-de-streetlegal-financing.png"
        imageAlt="Street-legal electric golf cart available to lease in Delaware"
        type="website"
        jsonLd={jsonLd}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="relative py-20 px-4 bg-gradient-to-r from-theme-primary to-blue-700 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <Badge className="bg-theme-orange text-white px-6 py-2 text-lg font-bold mb-6">
              GOLF CART LEASING
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Golf Cart Lease in Delaware</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-blue-100">
              Drive a brand-new street-legal DENAGO or EVOLUTION electric golf cart for a low fixed
              monthly payment. Flexible 12, 24, and 36-month terms for residents, businesses, and
              resorts across Delaware.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" />
                  Call 1-844-844-6638
                </Button>
              </a>
              <a href="#lease-quote">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white text-gray-900 border-white hover:bg-gray-100"
                >
                  Get Lease Pricing
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Why lease */}
        <section className="py-16 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Why Lease a Golf Cart in Delaware?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Leasing gives you a new cart with predictable payments and none of the long-term
                commitment of buying.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {leaseBenefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-lg p-4 shadow-sm">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lease terms / tiers */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Golf Cart Lease Terms</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the term that fits your needs. Request a custom quote for current monthly
                lease pricing on your preferred model.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {leaseTerms.map((term, i) => (
                <Card
                  key={i}
                  className={`relative shadow-lg ${
                    term.featured ? "border-2 border-theme-orange" : "border-none"
                  }`}
                >
                  {term.featured && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-theme-orange text-white">
                      MOST POPULAR
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 mx-auto bg-theme-orange/10 rounded-full flex items-center justify-center mb-4">
                      <div className="text-theme-orange">{term.icon}</div>
                    </div>
                    <CardTitle className="text-2xl">{term.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-center mb-4">{term.blurb}</p>
                    <div className="space-y-2 mb-6">
                      {term.points.map((p, j) => (
                        <div key={j} className="flex items-center">
                          <Check className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{p}</span>
                        </div>
                      ))}
                    </div>
                    <a href="#lease-quote">
                      <Button className="w-full bg-theme-primary hover:bg-blue-800 text-white">
                        Request Quote
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-6 max-w-3xl mx-auto">
              Monthly payment depends on the model, term length, and down payment. Looking to own
              instead?{" "}
              <Link href="/financing" className="text-theme-orange underline">
                Explore our financing options
              </Link>{" "}
              or compare with{" "}
              <Link href="/rentals" className="text-theme-orange underline">
                short-term rentals
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Lead form */}
        <section id="lease-quote" className="py-16 px-4 bg-gray-100">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Request Lease Pricing</h2>
              <p className="text-lg text-gray-600">
                Tell us what you need and our team will send you a personalized lease quote.
              </p>
            </div>
            <Card>
              <CardContent className="pt-6">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="John" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" type="tel" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What are you looking to lease?</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="e.g. I'd like a 24-month lease on a 4-passenger street-legal cart in Rehoboth Beach."
                              rows={4}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      size="lg"
                      disabled={leaseMutation.isPending}
                      className="w-full bg-theme-orange hover:bg-orange-600 text-white"
                    >
                      {leaseMutation.isPending ? "Sending..." : "Request My Lease Quote"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-gray-900 text-center">
              Golf Cart Lease FAQs
            </h2>
            <div className="space-y-6">
              {leaseFaqs.map((faq, i) => (
                <div key={i} className="border-b border-gray-200 pb-6">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Lease Your Golf Cart?</h2>
            <p className="text-xl mb-8">
              Talk to Delaware Golf Carts today about flexible lease terms on DENAGO and EVOLUTION
              electric carts.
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
                  Contact Us <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
