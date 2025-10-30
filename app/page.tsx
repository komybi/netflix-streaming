import Header from "@/components/header"
import Hero from "@/components/hero"
import ContentCarousel from "@/components/content-carousel"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <div className="space-y-8 px-4 py-8 md:px-8">
        <ContentCarousel title="Trending Now" category="trending" />
        <ContentCarousel title="Popular Series" category="series" />
        <ContentCarousel title="Action Movies" category="action" />
        <ContentCarousel title="Documentaries" category="documentary" />
      </div>
      <Footer />
    </main>
  )
}
