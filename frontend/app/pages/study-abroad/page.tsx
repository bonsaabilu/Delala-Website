import StudyPromotionPage from "../../components/Study/page";
import Navbar from "../../components/Navbar/page";
import Footer from "../../components/Footer/page";

export const metadata = {
    title: "Study Abroad Consultancy - GlobalGate Bonsa Delala",
    description: "Get professional help with your university applications, visa processing, and pre-departure preparation for studying abroad.",
};

export default function StudyPage() {
    return (
        <>
            <Navbar />
            <StudyPromotionPage />
            <Footer />
        </>
    );
}
