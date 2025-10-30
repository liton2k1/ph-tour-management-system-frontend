import { Card } from "@/components/ui/card";
import { Shield, Award, TrendingUp, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Safe & Secure",
      description: "Your safety is our priority with verified guides and secure bookings",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Best Price Guarantee",
      description: "Get the best deals with our competitive pricing and no hidden fees",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Expert Guides",
      description: "Experience tours led by knowledgeable local guides",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "24/7 Support",
      description: "Round-the-clock customer support for your peace of mind",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Why Choose <span className="text-primary">Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We make your travel dreams come true with exceptional service
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="text-center p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                {feature.icon}
              </div>
              <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}