import Navbar from "./components/Navbar/page";
import Hero from "./components/Hero/page";
import Footer from "./components/Footer/page";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}
