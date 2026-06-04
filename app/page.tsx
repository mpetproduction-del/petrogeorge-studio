import Nav from "@/components/Nav"
import HeroSection from "@/components/sections/HeroSection"
import WorkSection from "@/components/sections/WorkSection"
import ServicesSection from "@/components/sections/ServicesSection"
import ContactSection from "@/components/sections/ContactSection"
import FooterSection from "@/components/sections/FooterSection"

export default function Home() {
  return (
    <>
      <Nav />
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ContactSection />
      <FooterSection />
    </>
  )
}
