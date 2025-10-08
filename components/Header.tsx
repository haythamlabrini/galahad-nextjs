import Navigation from "@/components/Navigation";

export default function Header() {
  return (
    <header className="border-brand-light-border dark:border-brand-charcoal/20 dark:bg-brand-black/80 supports-[backdrop-filter]:dark:bg-brand-black/60 sticky top-0 z-50 border-b bg-white/80 px-4 py-4 backdrop-blur-md transition-all duration-200 supports-[backdrop-filter]:bg-white/60 sm:px-6 sm:py-6 md:px-8 lg:px-12 xl:px-16">
      <Navigation />
    </header>
  );
}
