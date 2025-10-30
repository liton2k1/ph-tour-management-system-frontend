import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router";
import {
  Target,
  Eye,
  Heart,
  Users,
  Globe,
  Award,
  Shield,
  MapPin,
  Star,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  const stats = [
    { value: "500+", label: "Tour Packages", icon: <MapPin className="w-6 h-6" /> },
    { value: "50K+", label: "Happy Travelers", icon: <Users className="w-6 h-6" /> },
    { value: "8", label: "Divisions Covered", icon: <Globe className="w-6 h-6" /> },
    { value: "4.9★", label: "Average Rating", icon: <Star className="w-6 h-6" /> },
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description: "We prioritize your satisfaction and safety above everything else. Your experience matters to us.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Trust & Transparency",
      description: "No hidden fees, verified guides, and honest reviews. What you see is what you get.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Excellence",
      description: "We maintain the highest standards in tour curation and customer service delivery.",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Local Expertise",
      description: "Our team consists of local experts who know Bangladesh like the back of their hand.",
    },
  ];

  const team = [
    {
      name: "Rafiqul Islam",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      bio: "Travel enthusiast with 15+ years in tourism",
    },
    {
      name: "Ayesha Khan",
      role: "Operations Head",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
      bio: "Expert in creating seamless travel experiences",
    },
    {
      name: "Mahbub Rahman",
      role: "Tour Director",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      bio: "Passionate guide with deep local knowledge",
    },
    {
      name: "Fatima Begum",
      role: "Customer Success",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      bio: "Dedicated to making every journey memorable",
    },
  ];

  const milestones = [
    { year: "2018", title: "Company Founded", description: "Started with a vision to showcase Bangladesh's beauty" },
    { year: "2019", title: "10K Travelers", description: "Reached our first major milestone" },
    { year: "2021", title: "Award Winning", description: "Received Best Tour Operator Award" },
    { year: "2024", title: "50K+ Happy Customers", description: "Continuing to grow and serve better" },
  ];

  const achievements = [
    "ISO 9001:2015 Certified",
    "Bangladesh Tourism Board Approved",
    "200+ Verified Tour Guides",
    "24/7 Customer Support",
    "Eco-Friendly Tourism Partner",
    "Best Tour Operator 2023",
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary opacity-10 blur-3xl rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-5 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              About <span className="text-primary">Our Journey</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              We're passionate about showcasing the breathtaking beauty of Bangladesh to travelers from around the world. Our mission is to create unforgettable experiences that connect people with culture, nature, and adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <Card key={idx} className="text-center p-6">
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Our <span className="text-primary">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2018, our company started with a simple dream: to share the hidden gems of Bangladesh with the world. What began as a small team of travel enthusiasts has grown into one of the country's most trusted tour operators.
                </p>
                <p>
                  We've helped over 50,000 travelers discover the pristine beaches of Cox's Bazar, the lush tea gardens of Sylhet, the mangrove forests of Sundarbans, and countless other breathtaking destinations across all 8 divisions of Bangladesh.
                </p>
                <p>
                  Our commitment to quality, safety, and authentic experiences has earned us recognition as a leading tour operator. But what truly drives us is the joy on our travelers' faces when they discover the magic of Bangladesh.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop"
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">6+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <div className="w-16 h-16 mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional, safe, and authentic travel experiences that showcase the natural beauty and rich cultural heritage of Bangladesh while supporting local communities and promoting sustainable tourism practices.
              </p>
            </Card>

            <Card className="p-8">
              <div className="w-16 h-16 mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Eye className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become the most trusted and preferred tour operator in Bangladesh, recognized globally for creating transformative travel experiences that leave lasting positive impacts on travelers and local communities alike.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our Core <span className="text-primary">Values</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  {value.icon}
                </div>
                <h3 className="font-bold text-xl mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-primary">Journey</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Key milestones that shaped our story
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <Card className="flex-1 p-6">
                    <h3 className="font-bold text-xl mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Meet Our <span className="text-primary">Team</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The passionate people behind your unforgettable experiences
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <Card key={idx} className="overflow-hidden group hover:shadow-xl transition-all">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-5 text-center">
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-5">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our <span className="text-primary">Achievements</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Recognition and certifications we're proud of
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="flex items-center gap-3 bg-card p-4 rounded-lg border">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="font-medium">{achievement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-5">
          <Card className="p-8 sm:p-12 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Start Your Adventure?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of happy travelers and explore the beauty of Bangladesh with us
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/all-tours">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Browse Tours
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Contact Us
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}