import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router";
import { useState } from "react";
import {
    Search,
    ChevronDown,
    ChevronUp,
    BookOpen,
    CreditCard,
    Shield,
    Users,
    MapPin,
    HelpCircle,
    MessageCircle,
    Mail,
    Phone,
} from "lucide-react";

export default function FAQP() {
    const [searchQuery, setSearchQuery] = useState("");
    const [openItems, setOpenItems] = useState<number[]>([]);
    const [activeCategory, setActiveCategory] = useState("all");

    const toggleItem = (index: number) => {
        setOpenItems((prev) =>
            prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
        );
    };

    const categories = [
        { id: "all", name: "All Questions", icon: <HelpCircle className="w-5 h-5" /> },
        { id: "booking", name: "Booking & Reservations", icon: <BookOpen className="w-5 h-5" /> },
        { id: "payment", name: "Payment & Refunds", icon: <CreditCard className="w-5 h-5" /> },
        { id: "cancellation", name: "Cancellation Policy", icon: <Shield className="w-5 h-5" /> },
        { id: "tour", name: "Tour Information", icon: <MapPin className="w-5 h-5" /> },
        { id: "safety", name: "Safety & Guidelines", icon: <Users className="w-5 h-5" /> },
    ];

    const faqs = [
        {
            category: "booking",
            question: "How do I book a tour?",
            answer: "Booking a tour is simple! Browse our tour packages, select your preferred tour, choose your dates, and click 'Book Now'. Fill in your details, make the payment, and you'll receive a confirmation email with your booking details and voucher.",
        },
        {
            category: "booking",
            question: "Can I book a tour for someone else?",
            answer: "Yes, you can book tours for others. During checkout, simply enter the traveler's details instead of yours. Make sure to provide accurate contact information so they receive all booking confirmations and updates.",
        },
        {
            category: "booking",
            question: "How far in advance should I book?",
            answer: "We recommend booking at least 2-4 weeks in advance, especially during peak seasons (October-March). However, we also offer last-minute bookings subject to availability.",
        },
        {
            category: "booking",
            question: "Do I need to print my booking confirmation?",
            answer: "No, you don't need to print anything. You can show the digital confirmation on your mobile device. However, we recommend having a backup copy saved offline in case of connectivity issues.",
        },
        {
            category: "payment",
            question: "What payment methods do you accept?",
            answer: "We accept all major credit/debit cards (Visa, Mastercard, American Express), mobile banking (bKash, Nagad, Rocket), bank transfers, and cash payments at our office. International customers can pay via PayPal or wire transfer.",
        },
        {
            category: "payment",
            question: "Is my payment information secure?",
            answer: "Absolutely! We use industry-standard SSL encryption and PCI-compliant payment gateways. Your financial information is never stored on our servers and all transactions are securely processed.",
        },
        {
            category: "payment",
            question: "Can I pay in installments?",
            answer: "Yes, we offer installment payment options for bookings over ৳20,000. Contact our customer service team to set up a payment plan that works for you.",
        },
        {
            category: "payment",
            question: "When will I receive my refund?",
            answer: "Refunds are processed within 5-7 business days after cancellation approval. The time it takes to appear in your account depends on your bank or payment provider, typically 7-14 business days.",
        },
        {
            category: "cancellation",
            question: "What is your cancellation policy?",
            answer: "Free cancellation up to 48 hours before the tour start date with full refund. Cancellations made 24-48 hours before receive a 50% refund. Cancellations within 24 hours or no-shows are non-refundable.",
        },
        {
            category: "cancellation",
            question: "Can I modify my booking dates?",
            answer: "Yes, you can modify your booking dates up to 72 hours before your tour for free, subject to availability. Changes within 72 hours may incur a ৳1,000 modification fee.",
        },
        {
            category: "cancellation",
            question: "What if the tour is cancelled by the company?",
            answer: "In rare cases where we need to cancel a tour due to unforeseen circumstances, you'll receive a full refund or the option to reschedule to another date at no extra cost. We'll notify you immediately if this occurs.",
        },
        {
            category: "cancellation",
            question: "Do you offer travel insurance?",
            answer: "We partner with leading travel insurance providers. We highly recommend purchasing travel insurance to protect against unexpected cancellations, medical emergencies, or trip interruptions.",
        },
        {
            category: "tour",
            question: "What's included in the tour package?",
            answer: "Each tour package varies, but typically includes transportation, accommodation, meals (as specified), tour guide, entrance fees, and activities mentioned in the itinerary. Check the specific tour details page for complete inclusions and exclusions.",
        },
        {
            category: "tour",
            question: "Are tour guides English-speaking?",
            answer: "Yes, all our tour guides are fluent in English and Bengali. We can also arrange guides who speak other languages upon request with advance notice.",
        },
        {
            category: "tour",
            question: "What is the group size?",
            answer: "Our group sizes range from 6-15 people for regular tours. We also offer private tours for couples, families, or larger groups with customized itineraries.",
        },
        {
            category: "tour",
            question: "Can dietary requirements be accommodated?",
            answer: "Absolutely! Please inform us of any dietary restrictions, allergies, or preferences during booking. We'll ensure suitable meal arrangements are made throughout your tour.",
        },
        {
            category: "tour",
            question: "What should I pack for the tour?",
            answer: "Pack comfortable walking shoes, weather-appropriate clothing, sunscreen, hat, insect repellent, medications, and a reusable water bottle. We'll send you a detailed packing list specific to your tour after booking.",
        },
        {
            category: "tour",
            question: "Is accommodation included?",
            answer: "Most multi-day tours include accommodation. The type varies by package (budget, standard, or luxury). Check your specific tour details for accommodation information and photos.",
        },
        {
            category: "safety",
            question: "Are your tours safe?",
            answer: "Safety is our top priority. All our guides are trained in first aid, we follow strict safety protocols, use licensed vehicles, and have 24/7 emergency support. We also maintain comprehensive insurance coverage.",
        },
        {
            category: "safety",
            question: "What COVID-19 precautions do you take?",
            answer: "We follow all government guidelines including sanitization of vehicles and equipment, temperature checks, availability of hand sanitizers, and maintaining social distancing where possible. Vaccination certificates may be required.",
        },
        {
            category: "safety",
            question: "Can children join the tours?",
            answer: "Yes! Many of our tours are family-friendly. Some tours have age restrictions for safety reasons, which will be clearly mentioned. Children under 5 usually travel free, and we offer discounts for children aged 5-12.",
        },
        {
            category: "safety",
            question: "What if I have a medical emergency during the tour?",
            answer: "Our guides are first-aid certified and carry medical kits. We have partnerships with local hospitals and clinics along tour routes. You'll also have access to our 24/7 emergency hotline throughout your tour.",
        },
    ];

    const filteredFaqs = faqs.filter((faq) => {
        const matchesCategory = activeCategory === "all" || faq.category === activeCategory;
        const matchesSearch =
            searchQuery === "" ||
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const quickLinks = [
        { icon: <MessageCircle className="w-5 h-5" />, title: "Live Chat", description: "Chat with our support team" },
        { icon: <Mail className="w-5 h-5" />, title: "Email Support", description: "info@touringbd.com" },
        { icon: <Phone className="w-5 h-5" />, title: "Call Us", description: "+880 1712-345678" },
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
                            Frequently Asked <span className="text-primary">Questions</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
                            Find answers to common questions about our tours, bookings, and policies
                        </p>

                        {/* Search Bar */}
                        <div className="max-w-2xl mx-auto relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                                type="text"
                                placeholder="Search for answers..."
                                className="pl-12 h-14 text-lg"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filters */}
            <section className="py-8 bg-muted/30 sticky top-0 z-20 border-b">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {categories.map((category) => (
                            <Button
                                key={category.id}
                                variant={activeCategory === category.id ? "default" : "outline"}
                                className="flex-shrink-0"
                                onClick={() => setActiveCategory(category.id)}
                            >
                                {category.icon}
                                <span className="ml-2">{category.name}</span>
                            </Button>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="py-16">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="max-w-4xl mx-auto">
                        {filteredFaqs.length === 0 ? (
                            <Card className="p-12 text-center">
                                <HelpCircle className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                                <h3 className="text-xl font-bold mb-2">No results found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your search or browse different categories
                                </p>
                            </Card>
                        ) : (
                            <div className="space-y-4">
                                {filteredFaqs.map((faq, index) => (
                                    <Card key={index} className="overflow-hidden">
                                        <button
                                            className="w-full p-6 text-left flex items-start justify-between hover:bg-muted/50 transition-colors"
                                            onClick={() => toggleItem(index)}
                                        >
                                            <div className="flex-1 pr-4">
                                                <h3 className="font-bold text-lg mb-1">{faq.question}</h3>
                                                {openItems.includes(index) && (
                                                    <p className="text-muted-foreground mt-3 leading-relaxed">
                                                        {faq.answer}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex-shrink-0">
                                                {openItems.includes(index) ? (
                                                    <ChevronUp className="w-5 h-5 text-primary" />
                                                ) : (
                                                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                                                )}
                                            </div>
                                        </button>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid sm:grid-cols-3 gap-6 mb-12">
                            <Card className="p-6 text-center">
                                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                                <p className="text-sm text-muted-foreground">Customer Support</p>
                            </Card>
                            <Card className="p-6 text-center">
                                <div className="text-3xl font-bold text-primary mb-2">&lt;2hrs</div>
                                <p className="text-sm text-muted-foreground">Average Response Time</p>
                            </Card>
                            <Card className="p-6 text-center">
                                <div className="text-3xl font-bold text-primary mb-2">98%</div>
                                <p className="text-sm text-muted-foreground">Customer Satisfaction</p>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Still Need Help */}
            <section className="py-16">
                <div className="container mx-auto px-4 sm:px-5">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                                Still Need <span className="text-primary">Help?</span>
                            </h2>
                            <p className="text-muted-foreground text-lg">
                                Our support team is always ready to assist you
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-3 gap-6">
                            {quickLinks.map((link, idx) => (
                                <Card key={idx} className="p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
                                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                        {link.icon}
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{link.title}</h3>
                                    <p className="text-sm text-muted-foreground">{link.description}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4 sm:px-5">
                    <Card className="max-w-4xl mx-auto p-8 sm:p-12 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                        <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                            Ready to Start Your Adventure?
                        </h3>
                        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                            Browse our amazing tour packages and book your next unforgettable journey
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link to="/all-tours">
                                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                    Browse Tours
                                </Button>
                            </Link>
                            <Link to="/contact">
                                <Button size="lg" variant="outline">
                                    Contact Support
                                </Button>
                            </Link>
                        </div>
                    </Card>
                </div>
            </section>
        </div>
    );
}