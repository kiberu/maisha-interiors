import { Award, Palette, Hammer, HeartHandshake } from "lucide-react";

interface FeaturesSectionProps {
  bgColor?: "white" | "gray";
}

export function FeaturesSection({ bgColor = "gray" }: FeaturesSectionProps) {
  const features = [
    {
      icon: Palette,
      title: "Bespoke Design",
      description: "Every piece is customized to your style, space, and preferences. Choose your fabric, color, and finish.",
    },
    {
      icon: Hammer,
      title: "Local Craftsmanship",
      description: "Handmade in Uganda using quality materials. Supporting local artisans and celebrating Ugandan craftsmanship.",
    },
    {
      icon: Award,
      title: "Quality Materials",
      description: "We source the finest materials, from solid hardwoods like Mugavu to premium upholstery fabrics.",
    },
    {
      icon: HeartHandshake,
      title: "Full-Service Partner",
      description: "From design conception to installation, we handle everything. Your trusted one-stop interior solution.",
    },
  ];

  const bgClass = bgColor === "white" ? "bg-white" : "bg-gray-50";

  return (
    <section className={`py-12 sm:py-16 lg:py-20 ${bgClass}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold">
            Designing With <span className="text-primary">Purpose</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We blend modern luxury with local craftsmanship to create interiors that are both beautiful and functional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

