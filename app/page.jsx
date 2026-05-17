import VANavbar from "@/components/VA-Navbar";
import VAHero from "@/components/VA-Hero";
import VAPracticeAreas from "@/components/VA-PracticeAreas";
import VAWhyUs from "@/components/VA-WhyUs";
import VAAbout from "@/components/VA-About";
import VATeam from "@/components/VA-Team";
import VAProcess from "@/components/VA-Process";
import VACommonCases from "@/components/VA-CommonCases";
import VAFaq from "@/components/VA-Faq";
import VAFinalCta from "@/components/VA-FinalCta";
import VAContact from "@/components/VA-Contact";
import VAFooter from "@/components/VA-Footer";
import VAWhatsAppFloat from "@/components/VA-WhatsAppFloat";

export default function VarelaAsociadosPage() {
  return (
    <main className="min-h-screen bg-va-paper">
      <VANavbar />
      <VAHero />
      <VAPracticeAreas />
      <VACommonCases />
      <VAWhyUs />
      <VAAbout />
      <VATeam />
      <VAProcess />
      <VAFaq />
      <VAFinalCta />
      <VAContact />
      <VAFooter />
      <VAWhatsAppFloat />
    </main>
  );
}
