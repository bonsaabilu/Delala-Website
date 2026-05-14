import WorkPromotionPage from "../../components/Work/page";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

export const metadata = {
    title: "Verified Work Abroad Consultants - GlobalGate Bonsa Delala",
    description: "Connect with officially licensed and verified labor export agencies to find safe and legal work opportunities in Middle East, Europe, and North America.",
};

export default function WorkPage() {
    return (
        <>
            <Navbar />
            <WorkPromotionPage />
            <Footer />
        </>
    );
}
