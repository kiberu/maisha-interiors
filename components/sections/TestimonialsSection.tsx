import { Star } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Nakato",
      location: "Najjera, Kampala",
      text: "Maisha Interiors transformed our living room into something extraordinary. The custom sofa set they designed fits perfectly and the quality is exceptional. Their attention to detail is unmatched!",
      rating: 5,
    },
    {
      name: "David Mukasa",
      location: "Kira",
      text: "We hired Maisha for our complete home interior and couldn't be happier. From the modular kitchen to the bedroom furniture, everything was crafted with care. They truly are your trusted partners.",
      rating: 5,
    },
    {
      name: "Grace Aciro",
      location: "Lubowa",
      text: "The team at Maisha Interiors is professional and creative. They listened to our ideas and brought them to life beyond our expectations. The custom dining set is the centerpiece of our home!",
      rating: 5,
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            What Our Clients <span className="text-primary">Say</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what some of our satisfied clients have to say about their experience with Maisha Interiors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-lg">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

