import Hero from "./components/Hero/page";
import Testimonials from "./components/Testimonials/page";

export default function Home() {
  return (
    <div style={{ backgroundColor: "#f8fafc" }}>
      <Hero />
      <Testimonials />
    </div>
  );
}
