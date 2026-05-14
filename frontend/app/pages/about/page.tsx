import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";
import AboutContent from "./AboutContent";

export const metadata = {
    title: "About Us - Bonsa Delala",
    description: "Learn more about Bonsa Delala, Ethiopia's premier platform for international study and work opportunities.",
};

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <AboutContent />
            <Footer />
        </>
    );
}
