import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { featuredProduct } from "@/constants/products";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="relative">
          {/* Background Circle */}
          {/* <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-white/50 blur-3xl" /> */}

          {/* Content */}
          
          <div className="relative z-10 text-center">
            <Image
              src="/maisha-icon.svg"
              alt="Maisha Interiors"
              width={100}
              height={100}
              className="object-contain mx-auto"
            />  
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-2">
              <span className="font-black">Live</span>{" "}
              <span className="font-light">Beautifully</span>
            </h2>
            
            <p className="text-sm sm:text-base text-muted-foreground mb-8 lg:mb-12">
              Bespoke Furniture | Interior Design | Space Planning
            </p>

            {/* Featured Product */}
            <div className="relative max-w-7xl mx-auto">
              <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
                <Image
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Price Badge */}
              {/* <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
                <Badge className="bg-primary text-primary-foreground px-4 py-2 text-base sm:text-lg rounded-full">
                  ${featuredProduct.price}
                </Badge>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

