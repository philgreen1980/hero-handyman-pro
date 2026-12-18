import { googleReviews as g } from "@/data/googleReviews";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Star, Quote, Phone, ArrowLeft, CheckCircle } from "lucide-react";
import SEO from "@/components/SEO";
import { trackPhoneClick, trackCTAClick } from "@/lib/analytics";
import { useSeoRoute } from '@/hooks/useSeoRoute';

const reviews = [g.tammyTvetene, g.jasonKempf, g.rachelRodgers, g.debbieDudzik, g.careyKrieger, g.jesseZaretsky, g.barbMohn, g.nick];

export default function HandymanReviews() {
  const seo = useSeoRoute();
  return (
    <div className="min-h-screen bg-white">
      <SEO {...seo} />
      
      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-700 to-teal-900 text-white py-16 px-6">
        <div className="container max-w-5xl mx-auto">
          <Link href="/reviews/">
            <Button variant="ghost" className="text-white hover:bg-white/10 mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" /> All Reviews
            </Button>
          </Link>
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Handyman Service Reviews — St. Louis & Metro East
            </h1>
            <p className="text-xl text-teal-50 mb-8">
              Reviews from our Google profiles, in our customers' own words.
            </p>
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="flex">
                {[1,2,3,4,5].map(star => (
                  <Star key={star} className="w-6 h-6 fill-orange-500 text-orange-500" />
                ))}
              </div>
              <span className="text-2xl font-bold">4.8</span>
              <span className="text-teal-100">(460 Google reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-teal-800 text-white py-4 px-6">
        <div className="container max-w-5xl mx-auto flex flex-wrap gap-6 justify-center">
          {["Insured & Bonded", "Same/Next-Day Availability", "Transparent Pricing", "Background-Checked"].map(item => (
            <div key={item} className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle className="w-4 h-4 text-teal-300" /> {item}
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 px-6">
        <div className="container max-w-5xl mx-auto">
          <div className="grid gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-teal-700 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{review.name}</h3>
                    <p className="text-gray-600">Google review, {review.profile} profile</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
                <div className="bg-teal-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-semibold text-teal-900">Project: {review.project}</p>
                </div>
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-teal-200" />
                  <p className="text-gray-700 leading-relaxed pl-6">{review.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Explore Our Handyman Services</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Drywall & Ceiling Repair", href: "/handyman-services/drywall-repair/" },
              { label: "Ceiling Fan Installation", href: "/handyman-services/ceiling-fan-installation/" },
              { label: "Faucet & Sink Repair", href: "/handyman-services/faucet-install-and-repair/" },
              { label: "Home Repair Punch Lists", href: "/handyman-services/home-repair-services/" },
              { label: "Interior Trim & Carpentry", href: "/handyman-services/trim-carpentry/" },
              { label: "Senior Accessibility Upgrades", href: "/handyman-services/senior-accessibility-upgrades/" },
            ].map(link => (
              <Link key={link.href} href={link.href}>
                <span className="inline-block border border-teal-600 text-teal-700 hover:bg-teal-50 font-medium px-4 py-2 rounded-full text-sm cursor-pointer transition-colors">
                  {link.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-br from-teal-700 to-teal-900 text-white">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready for your project? Get a free quote in 24 hrs.</h2>
          <p className="text-xl text-teal-50 mb-8">
            Tell us what you need. We'll give you a clear, firm price before any work starts.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/booking/">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8"
                onClick={() => trackCTAClick('Get Free Quote', 'Handyman Reviews - Bottom CTA')}
              >
                Get Free Quote
              </Button>
            </Link>
            <a href="tel:800-741-6056" onClick={() => trackPhoneClick('800-741-6056', 'Handyman Reviews Bottom')}>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-teal-800 rounded-full px-8">
                <Phone className="w-5 h-5 mr-2" /> Call: 800-741-6056
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
