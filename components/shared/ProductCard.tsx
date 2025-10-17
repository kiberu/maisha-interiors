import Image from "next/image";
import Link from "next/link";
import { Star, MessageCircle } from "lucide-react";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    id,
    name,
    image,
    badge,
    rating,
    reviews,
    inStock = true,
  } = product;

  return (
    <Card className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300">
      <Link href={`/products/${id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Badge */}
          {badge && (
            <div className="absolute top-4 left-4 z-10">
              <Badge className="bg-primary text-primary-foreground">
                {badge}
              </Badge>
            </div>
          )}
          
          {/* Stock Status */}
          {!inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Badge variant="secondary" className="text-base">
                Out of Stock
              </Badge>
            </div>
          )}
          
          {/* Talk to Us - Shows on Hover */}
          {inStock && (
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button 
                className="w-full rounded-full" 
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  const message = `Hi! I'm interested in ${name}. Can you provide more information?`;
                  window.open(`https://wa.me/256700604711?text=${encodeURIComponent(message)}`, '_blank');
                }}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Whatsapp Us
              </Button>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 space-y-3">
        {/* <Link href={`/products/${id}`}> */}
          <h3 className="font-poppins font-semibold text-base leading-tight hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
        {/* </Link> */}

        {/* Rating */}
        {rating !== undefined && reviews !== undefined && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(rating)
                      ? "fill-maisha-orange text-maisha-orange"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({reviews})
            </span>
          </div>
        )}

        {/* View Details */}
        <div className="flex items-center justify-end">
          {/* <Link href={`/products/${id}`}>
            <Button variant="ghost" size="sm" className="text-sm">
              View Details
            </Button>
          </Link> */}
        </div>
      </div>
    </Card>
  );
}

