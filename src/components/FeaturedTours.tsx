import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { Star, Clock, ArrowRight } from "lucide-react";

export default function FeaturedTours() {
    // Replace with your API data
    const featuredTours = [
        {
            id: 1,
            title: "Cox's Bazar Beach Adventure",
            duration: "3 Days",
            price: "৳15,000",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=300&fit=crop",
            rating: 4.8,
            reviews: 128,
        },
        {
            id: 2,
            title: "Sundarbans Wildlife Tour",
            duration: "2 Days",
            price: "৳12,000",
            image: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=500&h=300&fit=crop",
            rating: 4.9,
            reviews: 95,
        },
        {
            id: 3,
            title: "Sylhet Hill Escape",
            duration: "4 Days",
            price: "৳18,000",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
            rating: 4.7,
            reviews: 142,
        },
    ];

    return (
        <section className="py-16 sm:py-20 lg:py-24">
            <div className="container mx-auto px-4 sm:px-5">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Featured <span className="text-primary">Tour Packages</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Handpicked tours curated by travel experts for unforgettable experiences
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredTours.map((tour) => (
                        <Card
                            key={tour.id}
                            className="overflow-hidden group hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={tour.image}
                                    alt={tour.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                />
                                <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                                    Featured
                                </div>
                            </div>
                            <CardContent className="p-5">
                                <div className="flex items-center gap-2 mb-3">
                                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    <span className="font-semibold">{tour.rating}</span>
                                    <span className="text-muted-foreground text-sm">
                                        ({tour.reviews} reviews)
                                    </span>
                                </div>
                                <h3 className="font-bold text-xl mb-3">{tour.title}</h3>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Clock className="w-4 h-4" />
                                        <span className="text-sm">{tour.duration}</span>
                                    </div>
                                    <div className="text-2xl font-bold text-primary">{tour.price}</div>
                                </div>
                                <Button className="w-full">
                                    Book Now
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link to="/all-tours">
                        <Button size="lg" variant="outline">
                            View All Tours
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}