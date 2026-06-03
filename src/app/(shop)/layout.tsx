import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { BackToTop } from "@/components/layout/BackToTop";
import { NavigationProgress } from "@/components/ui/NavigationProgress";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <NavigationProgress />
      </Suspense>
      <Header />
      <main className="min-h-[50vh] min-w-0 flex-1 overflow-x-hidden pb-[calc(3.25rem+var(--safe-bottom))] md:pb-0">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
      <BackToTop />
    </>
  );
}
