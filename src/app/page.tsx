"use client";
import AboutMe from "@/components/details/about-me/about-me";
import Projects from "@/components/details/projects/page";
import ExperienceAccordion from "@/components/details/experience-accordion/page";
import SocialMedia from "@/components/details/socials/socials";
import SkillsMarquee from "@/components/details/skills-marquee/page";
import GitHubContributions from "@/components/details/github-contributions/page";
import ReusableComponent from "@/components/reusable-component/page";
import SpotifyPlayer from "@/components/spotify-player";
import ImageCarousel from "@/components/details/images-carousel/page";
import Hobby from "@/components/details/hobby/page";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="custom:h-screen flex flex-col custom:flex-row gap-1 bg-[#f4f4f5] dark:bg-black text-zinc-100 selection:bg-white relative selection:text-black">
      <section className="flex flex-col min-h-screen text-white gap-1 py-2 custom:flex-1 custom:min-w-0 w-full h-screen z-2 custom:h-5/8">
        <div className="w-full h-7/12 custom:h-5/8 flex justify-center items-center border border-zinc-200/10 dark:border-zinc-800/10 rounded-br-3xl rounded-tr-3xl overflow-hidden relative pt-2">
          <ImageCarousel />
        </div>
        <div className="w-full h-5/12 custom:h-3/8 flex flex-row gap-1 p-1 pl-3">
          <div className="backdrop-blur-2xl relative w-2/3 md:w-1/2 h-full rounded-2xl p-1 overflow-hidden">
            <Hobby />
          </div>

          <ReusableComponent className="w-1/3 md:w-1/2 relative h-full bg-zinc-800/50 backdrop-blur-2xl overflow-hidden p-0">
            <SpotifyPlayer />
          </ReusableComponent>
        </div>
      </section>
      <section className="text-10xl h-full custom:flex-1 custom:min-w-0 w-full overflow-y-auto no-scrollbar pr-3">
        <div className="flex flex-col gap-1 p-1 pt-2">
          <div className="w-full flex gap-1 items-start pt-3">
            <AboutMe />
            <SocialMedia />
          </div>
          <ExperienceAccordion />
          <Projects />
          <SkillsMarquee />
          <GitHubContributions />
          <Footer />
        </div>
      </section>
    </div>
  );
}
