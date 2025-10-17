import Image from "next/image";
import { Award, Users, Clock, Heart } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/shared/Container";
import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/constants/products";

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: "Quality First",
      description:
        "We partner with skilled craftsmen to ensure every piece meets our high standards.",
    },
    {
      icon: Heart,
      title: "Sustainable Design",
      description:
        "Eco-friendly materials and ethical production practices guide our choices.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description:
        "Your satisfaction is our priority, from selection to delivery and beyond.",
    },
    {
      icon: Clock,
      title: "Timeless Style",
      description:
        "Classic designs that transcend trends and remain beautiful for years.",
    },
  ];

  return (
    <>
      <PageHeader
        title="About Us"
        description="Creating beautiful, functional spaces since 2008"
        breadcrumbs={[{ label: "About", href: "/about" }]}
      />

      {/* Our Story */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80"
                alt="Modern furniture showroom"
                fill
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Our <span className="text-primary">Story</span>
              </h2>

              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in the early 2020s by local design professionals, Maisha Interiors
                  has quickly grown into a one-stop interior solution provider in Kampala, Uganda.
                  We pride ourselves on handling everything to do with furniture and interior design
                  as your trusted partner.
                </p>

                <p>
                  At Maisha Interiors, we don&apos;t just sell furniture – we design whole lifestyles.
                  Every piece in our collection is handmade in Uganda, celebrating local craftsmanship
                  while blending contemporary design with timeless elegance. We believe good designs
                  take time, and we guide clients from initial concept to the final finishing touches.
                </p>

                <p>
                  Today, we operate a beautiful showroom at Najjera Business Hub, where clients can
                  experience our furniture firsthand and work with our team to create spaces that
                  truly reflect their style. From custom sofas to complete home transformations,
                  we&apos;re committed to helping you live beautifully.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Values */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-primary">Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="border-0 shadow-md hover:shadow-xl transition-shadow"
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2">
                Bespoke
              </h3>
              <p className="text-muted-foreground">Custom Furniture</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2">
                100%
              </h3>
              <p className="text-muted-foreground">Made in Uganda</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2">
                Full
              </h3>
              <p className="text-muted-foreground">Turnkey Solutions</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2">
                Najjera
              </h3>
              <p className="text-muted-foreground">Showroom Location</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-white">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              What Our <span className="text-primary">Customers Say</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real stories from real customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-0 shadow-md hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary text-xl">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

