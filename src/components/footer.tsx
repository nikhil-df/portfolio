import { portfolioData } from "@/lib/information";
import Link from "next/link";

export default function Footer() {
  const text = "portfolio";
  return (
    <section className="flex flex-row-reverse dark:bg-zinc-900/80 dark:text-[#ECEADC]  bg-[#ECEADC]/80 text-[#282428] gap-1 w-full pb-1  h-[40vh] rounded-2xl overflow-hidden backdrop-blur-3xl">
      <div className="w-full h-full @container">
        <div className="w-full h-full  flex flex-col justify-end items-end gap-3 font-excon leading-none relative blur-[0.1px] select-none pointer-events-none mt-5">
          <div className=" font-black text-[clamp(5rem,24.5cqw,17.5rem)] tracking-tight relative leading-none">
            <span>
              <span className="absolute bottom-[0.05em] left-[-0.58em] lowercase">
                p
              </span>
            </span>
            <span className="m">o</span>
            <span>r</span>
            <span className=" ">
              <span>t</span>
            </span>
            <span className="blur-[0.3px] ">
              <span>f</span>
            </span>

            <span className="">
              <span>o</span>
            </span>
            <span className="">
              <span>l</span>
            </span>
            <span className="">
              <span>i</span>
            </span>
            <span className="relative after:content-[''] after:absolute after:top-8 after:-right-6 after:w-20 after:h-20 after:rounded-[52%_48%_73%_27%/50%_63%_37%_50%] after:bg-[#282428] after:scale-125 after:opacity-60 after:blur-3xl">
              <span>o</span>
            </span>
          </div>
        </div>
      </div>
      {/*<div className=" w-full flex h-full justify-start items-end p-3">
        <div className="">
          {portfolioData.personalInfo.socials.map((social, id) => (
            <Link key={id} href={social.url} className="animated-hover">
              <span className="animated-navbar-line after:h-[0.1px]!">
                {social.platform}
              </span>
            </Link>
          ))}
        </div>
      </div>*/}
    </section>
  );
}
