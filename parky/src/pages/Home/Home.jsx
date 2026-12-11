import GuardCta from "../../components/GuardCta/GuardCta.jsx";
import Hero from "../../components/Hero/Hero.jsx";
import Features from "../../components/Features/Features.jsx";
import WhyParky from "../../components/WhyParky/WhyParky.jsx";
import JoinForm from "../../components/JoinForm/JoinForm.jsx";
import FAQ from "../../components/FAQ/FAQ.jsx";
import DownloadApp from "../../components/DownloadApp/DownloadApp.jsx";

export default function Home() {
  return (
    <main>
      <GuardCta />
      <Hero />
      <Features />
      <WhyParky />
      <JoinForm />
      <FAQ />
      <DownloadApp />
    </main>
  );
}
