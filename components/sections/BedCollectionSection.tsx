import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { bedProduct } from "@/constants/products";

export function BedCollectionSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light leading-relaxed">
            OUR <span className="font-bold text-primary">BED</span> COLLECTION BLENDS
            <br />
            MODERN SCANDINAVIAN DESIGN WITH
            <br />
            <span className="font-bold text-primary">SCULPTURAL FORMS</span>, ENHANCING ANY
            <br />
            SPACE WITH <span className="font-bold text-primary">COMFORT</span> AND{" "}
            <span className="font-bold">STYLE</span>.
          </h2>
        </div>

        {/* Product Showcase */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-[16/10]">
            <Image
              src={bedProduct.image}
              alt={bedProduct.name}
              fill
              className="object-contain"
            />

            {/* Product Info Badge */}
            <div className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-white rounded-lg shadow-lg p-4 max-w-xs">
              <p className="text-xs font-semibold text-primary mb-2">BED MATERIAL</p>
              <p className="text-xs text-muted-foreground line-clamp-3">
                {bedProduct.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

