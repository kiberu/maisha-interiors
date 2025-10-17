import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-primary overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform <br className="hidden sm:block" />
            Your Space?
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Visit our showroom in Najjera or get in touch today. Let&apos;s create a beautiful, 
            functional space that reflects your style and enhances your lifestyle.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link href="/contact">
              <Button 
                size="lg" 
                variant="secondary" 
                className="rounded-full group w-full sm:w-auto"
              >
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a href="tel:+256700604711">
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full bg-transparent border-white text-white hover:bg-white hover:text-primary w-full sm:w-auto"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Us Now
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <Phone className="w-8 h-8 text-white mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Call or WhatsApp</h3>
              <a 
                href="tel:+256700604711" 
                className="text-white/90 hover:text-white transition-colors"
              >
                +256 700 604 711
              </a>
              <br />
              <a 
                href="tel:+256789462260" 
                className="text-white/90 hover:text-white transition-colors"
              >
                +256 789 462 260
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <MapPin className="w-8 h-8 text-white mb-3 mx-auto" />
              <h3 className="text-white font-semibold mb-2">Visit Our Showroom</h3>
              <p className="text-white/90">
                Najjera Business Hub<br />
                Mbogo Road, Najjera<br />
                Next to Daylight Supermarket
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

