import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { WhoWeHelp } from "@/components/who-we-help"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhoWeHelp />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
