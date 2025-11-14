import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";
import { useGetAllToursQuery } from "@/redux/features/tour/tour.api";
import { Link } from "react-router";

export default function PopularDestinations() {
  const { data } = useGetAllToursQuery(undefined);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Popular <span className="text-primary">Destinations</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the most loved travel destinations in Bangladesh
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data?.slice(0, 4)?.map((destination) => {
            const imageUrl = destination?.images?.[0] || "/placeholder.png";

            return (
              <Card
                key={destination._id}
                className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 p-0"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={destination.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  {/* Since API has no rating, add static 5 star OR remove this */}
                  <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">5.0</span>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2">
                    {destination.title}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {destination.location}
                  </p>

                  <Button asChild variant="link" className="mt-2 p-0 h-auto">
                    <Link to={`/tour/${destination._id}`}>
                      Explore <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
