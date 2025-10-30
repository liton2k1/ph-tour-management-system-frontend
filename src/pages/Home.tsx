import PopularDestinations from "@/components/PopularDestinations";
import Testimonials from "@/components/Testimonials";
import Hero from "@/components/ui/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";

const Home = () => {
  return (
    <div>
      <Hero />
      <PopularDestinations />
      <PopularDestinations />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
};

export default Home;
