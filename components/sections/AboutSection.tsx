import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80"
                alt="Modern furniture showroom"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-secondary/30 rounded-full blur-2xl" />
          </div>

          {/* Content Side */}
          <div className="space-y-6 order-1 lg:order-2">
            <div className="inline-block">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              WE DESIGN <span className="text-primary">WHOLE LIFESTYLES</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p className="text-base sm:text-lg leading-relaxed">
                At Maisha Interiors, we don&apos;t just sell furniture – we design whole lifestyles.
                Based in Kampala, Uganda, we are your one-stop interior solution provider,
                handling everything from conceptual design to custom furniture production.
              </p>
              
              <p className="text-base sm:text-lg leading-relaxed">
                We specialize in customizing modern and luxury furniture design for your sweet home.
                Our bespoke pieces blend local Ugandan craftsmanship with contemporary style,
                ensuring every item is handmade with attention to detail and built to last.
              </p>
              
              <p className="text-base sm:text-lg leading-relaxed">
                From custom sofas and dining sets to modular kitchens and complete interior
                transformations, we are your trusted partners in creating beautiful, functional
                spaces that truly reflect your style.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Bespoke</h3>
                <p className="text-sm text-muted-foreground">Custom Furniture</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Local</h3>
                <p className="text-sm text-muted-foreground">Made in Uganda</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-bold text-primary mb-2">2020s</h3>
                <p className="text-sm text-muted-foreground">Founded</p>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/about">
                <Button size="lg" className="rounded-full group">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

