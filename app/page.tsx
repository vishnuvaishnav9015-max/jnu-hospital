import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Departments from "@/components/home/Departments";
import Doctors from "@/components/home/Doctors";
import TestimonialsCTA from "@/components/home/TestimonialsCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Departments />
      <Doctors />
      <TestimonialsCTA />
    </>
  );
}
