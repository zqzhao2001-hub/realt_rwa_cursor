import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ROICalculator from "@/components/shared/ROICalculator";
import LiveActivityFeed from "@/components/shared/LiveActivityFeed";
import { AIChatWidget } from "@/components/shared/AIChatWidget";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ROICalculator />
      <LiveActivityFeed />
      <AIChatWidget />
    </>
  );
}
