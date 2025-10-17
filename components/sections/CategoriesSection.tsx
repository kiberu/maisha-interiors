import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/constants/products";

export function CategoriesSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            LOVE WHERE YOU LIVE
          </h2>
          <Link href="/shop">
            <Button variant="outline" className="rounded-full group">
              VIEW ALL COLLECTIONS
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Large Card - Seating */}
          <Link href="/shop" className="sm:col-span-1 lg:row-span-2 group relative overflow-hidden rounded-2xl aspect-square sm:aspect-auto cursor-pointer">
            <div className="relative h-full min-h-[300px] lg:min-h-[400px]">
              <Image
                src={categories[0].image}
                alt={categories[0].name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <h3 className="text-xl sm:text-2xl font-bold">{categories[0].name}</h3>
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* Tables */}
          <Link href="/shop" className="sm:col-span-1 lg:col-span-2 group relative overflow-hidden rounded-2xl cursor-pointer">
            <div className="relative aspect-[16/9]">
              <Image
                src={categories[1].image}
                alt={categories[1].name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <h3 className="text-xl sm:text-2xl font-bold">{categories[1].name}</h3>
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* Lighting */}
          <Link href="/shop" className="sm:col-span-1 group relative overflow-hidden rounded-2xl cursor-pointer">
            <div className="relative aspect-square">
              <Image
                src={categories[2].image}
                alt={categories[2].name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <h3 className="text-xl sm:text-2xl font-bold">{categories[2].name}</h3>
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>

          {/* Accessories */}
          <Link href="/shop" className="sm:col-span-1 lg:col-span-2 group relative overflow-hidden rounded-2xl cursor-pointer">
            <div className="relative aspect-[16/9]">
              <Image
                src={categories[3].image}
                alt={categories[3].name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <h3 className="text-xl sm:text-2xl font-bold">{categories[3].name}</h3>
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

