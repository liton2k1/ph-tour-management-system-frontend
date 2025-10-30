import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";

export default function PopularDestinations() {
    // Replace with your API data
    const popularDestinations = [
        {
            id: 1,
            name: "Cox's Bazar",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
            tours: 45,
            rating: 4.8,
        },
        {
            id: 2,
            name: "Sundarbans",
            image: "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=500&h=300&fit=crop",
            tours: 32,
            rating: 4.9,
        },
        {
            id: 3,
            name: "Sylhet Tea Gardens",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&h=300&fit=crop",
            tours: 28,
            rating: 4.7,
        },
        {
            id: 4,
            name: "Saint Martin",
            image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=300&fit=crop",
            tours: 21,
            rating: 4.9,
        },
    ];

    return (
        <section className="py-16 sm:py-20 lg:py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Popular <span className="text-primary">Destinations</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Discover the most loved travel destinations in Bangladesh
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {popularDestinations.map((destination) => (
                        <Card
                            key={destination.id}
                            className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm font-semibold">{destination.rating}</span>
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <h3 className="font-bold text-lg mb-2">{destination.name}</h3>
                                <p className="text-sm text-muted-foreground">
                                    {destination.tours} tours available
                                </p>
                                <Button variant="link" className="mt-2 p-0 h-auto">
                                    Explore <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}