"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { newArrivals } from "@/constants/products";

export function NewArrivalsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            NEW ARRIVALS
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl">
            Explore Our New Collection, Inspired By The Seamless Blend Of Personal And
            Professional Living. Our New Arrivals Offer Modern Style And Practical Design Objects To Any
            Setting, Providing Both Elegance And Functionality For Your Home.
          </p>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="flex justify-end gap-2 mb-6">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-white shadow-md hover:bg-gray-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="rounded-full bg-primary hover:bg-primary/90 shadow-md"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {newArrivals.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground uppercase mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-semibold text-sm line-clamp-2">
                      {product.name}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

