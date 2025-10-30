import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useGetDivisionQuery } from "@/redux/features/division/division.api";
import { ArrowRight, MapPin, Users, Globe, Compass } from "lucide-react";

export default function HeroSection() {
  const [selectedDivision, setSelectedDivision] = useState<string | undefined>(
    undefined
  );

  const { data: divisionData } = useGetDivisionQuery(undefined);

  const divisionOption = divisionData?.map(
    (item: { _id: string; name: string }) => ({
      label: item.name,
      value: item._id,
    })
  );

  return (
    <section className="relative overflow-hidden pt-20 pb-12 sm:pt-24 sm:pb-16 md:pt-28 md:pb-20 lg:pt-40 lg:pb-32">
      {/* Gradient Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary opacity-10 dark:opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-secondary opacity-10 dark:opacity-20 blur-3xl rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-5 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 text-center lg:text-left">
            <span className="px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-primary/10 text-primary border border-primary/20 inline-block">
              Trusted by 50K+ Happy Travelers
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent">
                Explore Bangladesh
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                Your Way. Today.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Book tours, discover hidden gems, experience authentic culture — all from the comfort of your home.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link to="/all-tours" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90">
                  View All Tours
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 pt-2 sm:pt-4 text-foreground">
              <div className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold">500+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Tour Packages</div>
              </div>
              <div className="w-px h-8 sm:h-10 md:h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold">50K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Happy Travelers</div>
              </div>
              <div className="w-px h-8 sm:h-10 md:h-12 bg-border"></div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-bold">4.9★</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative bg-card/70 backdrop-blur-xl rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 border border-border shadow-2xl">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-center">
                Find Your Perfect Tour 🌍
              </h3>

              {/* Search Box */}
              <div className="mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg sm:rounded-xl bg-background/50 border border-border">
                <div className="flex flex-col gap-3">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Select onValueChange={(value) => setSelectedDivision(value)}>
                      <SelectTrigger className="pl-10 w-full">
                        <SelectValue placeholder="Select your destination" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Divisions of Bangladesh</SelectLabel>
                          {divisionOption?.map(
                            (item: { value: string; label: string }) => (
                              <SelectItem key={item.value} value={item.value}>
                                {item.label}
                              </SelectItem>
                            )
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedDivision ? (
                    <Link to={`/tour?division=${selectedDivision}`} className="w-full">
                      <Button className="w-full">
                        Search Tours
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  ) : (
                    <Button disabled className="w-full">
                      Search Tours
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 sm:space-y-5 lg:space-y-6">
                {[
                  {
                    icon: <Compass className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
                    title: "Choose Your Destination",
                    text: "Explore 8 divisions with unique attractions.",
                  },
                  {
                    icon: <MapPin className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
                    title: "Browse Curated Tour Packages",
                    text: "Find tours that match your interests & budget.",
                  },
                  {
                    icon: <Users className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
                    title: "Book with Trusted Guides",
                    text: "Connect with verified local tour operators.",
                  },
                  {
                    icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />,
                    title: "Experience Authentic Culture",
                    text: "Create unforgettable memories with locals.",
                  },
                ].map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shrink-0">
                      {step.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm sm:text-base md:text-lg">{step.title}</div>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}