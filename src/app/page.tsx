import NavigationBar from "@/components/navigation-bar";
import LandingHero from "@/components/landing-hero";
import MarqueeStrip from "@/components/marquee-strip";
import FeatureCarousel from "@/components/feature-carousel";
import StickerShowcase from "@/components/sticker-showcase";
import AppScreenshots from "@/components/app-screenshots";
import HowItWorks from "@/components/how-it-works";
import TrustSection from "@/components/trust-section";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";

const marqueeItems1 = [
  "MÃ HÓA ĐẦU CUỐI",
  "STICKER ĐỘC QUYỀN",
  "CHẶN SPAM MIỄN PHÍ",
  "AI THÔNG MINH",
  "BẢO MẬT TỐI ĐA",
  "GIAO DIỆN THUẦN VIỆT",
  "CHẾ ĐỘ GIA ĐÌNH",
];

const marqueeItems2 = [
  "TẢI MIỄN PHÍ",
  "CHAT NHÓM",
  "GỬI FILE",
  "VIDEO CALL",
  "GHI ÂM",
  "TÙY BIẾN GIAO DIỆN",
  "ĐỒNG BỘ ĐA THIẾT BỊ",
  "NHẠC CHUÔNG TÙY CHỌN",
];

export default function HomePage() {
  return (
    <>
      <NavigationBar />
      <main className="flex-1">
        <LandingHero />
        <MarqueeStrip items={marqueeItems1} dark />
        <FeatureCarousel />
        <StickerShowcase />
        <AppScreenshots />
        <MarqueeStrip items={marqueeItems2} />
        <HowItWorks />
        <TrustSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
