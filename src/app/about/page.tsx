import About from "@/components/about";

export default function AboutPage() {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/aboutbg.png')" }}
    >
      {/* Optional overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-white/10 pointer-events-none" />
      <About />
    </section>
  );
}
