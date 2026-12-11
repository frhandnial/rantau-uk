import { chatAiConfigured } from "@/lib/chat-ai";
import { site } from "@/lib/content";
import { DawnBand, DuskBand } from "@/components/art/Scenes";
import { Chat } from "@/components/Chat";
import { FormDialog } from "@/components/forms";
import { Intro } from "@/components/Intro";
import { SiteHeader } from "@/components/SiteHeader";
import { About } from "@/components/sections/About";
import { Committee } from "@/components/sections/Committee";
import { Contact, GetInvolved, Testimonials } from "@/components/sections/Community";
import { Festival } from "@/components/sections/Festival";
import { Hero } from "@/components/sections/Hero";
import { History } from "@/components/sections/History";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Vision } from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
      <Intro tagline={site.about.tagline} />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <History />
        <Vision />
        <Committee />
        <DuskBand />
        <Festival />
        <Testimonials />
        <DawnBand />
        <GetInvolved />
        <Contact />
      </main>
      <SiteFooter />
      <FormDialog chapters={site.about.chapters} />
      <Chat ai={chatAiConfigured()} />
    </>
  );
}
