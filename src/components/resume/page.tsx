import Image from "next/image";
import { portfolioData } from "@/lib/information";
import { cn } from "@/lib/utils";
import { div } from "three/src/nodes/math/OperatorNode.js";

function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "font-boska text-xl md:text-2xl font-medium uppercase text-start tracking-tight leading-none",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function ContactField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 leading-1 md:leading-1.5 ">
      <p className="text-[11px] md:text-[9px] font-bold uppercase ">{label}</p>
      <div className="border-b border-black/80 dark:border-[#FBF6F3]/70 " />
      <p className="text-[13px] md:text-[11px] lowercase font-medium pt-1">
        [{value}]
      </p>
    </div>
  );
}

function ProficiencyDots({
  level,
  total = 5,
}: {
  level: number;
  total?: number;
}) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "size-2 rounded-full border border-black dark:border-white",
            i < level ? "bg-black dark:bg-white" : "bg-transparent",
          )}
        />
      ))}
    </div>
  );
}

const workExperience = [
  {
    company: "Liceria & Co.",
    period: "2020–2032",
    role: "Job Position",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    company: "Studio Shodwe",
    period: "2020–2032",
    role: "Job Position",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    company: "Wardiere Inc.",
    period: "2020–2032",
    role: "Job Position",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const languages = [
  { name: "TypeScript", level: 4 },
  { name: "Dart", level: 3 },
];

const skills = [
  "React Native",
  "Flutter",
  "Dart",
  "TypeScript & JavaScript",
  "Expo",
  "Redux Toolkit",
  "Firebase & Supabase",
  "Problem Solving",
  "Critical Thinking",
  "Clean Code & Debugging",
  "Git & GitHub",
];

const education = [
  {
    institution: "Wardiere University",
    period: "2020–2032",
    degree: "Bachelor of Business Management",
  },
  {
    institution: "Wardiere University",
    period: "2020–2032",
    degree: "Bachelor of Business Management",
  },
];

export default function Resume() {
  const { personalInfo } = portfolioData;
  const today = new Date();
  const formattedDate = `${String(today.getDate()).padStart(2, "0")}\\${String(today.getMonth() + 1).padStart(2, "0")}\\${today.getFullYear()}`;
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Nikhil-resume.pdf";
    link.download = "resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <article className="bg-[#ECEADC] dark:bg-[#282428] dark:text-[#FBF6F3] text-black font-excon selection:bg-amber-100/60 relative">
      <div className="lg:mx-[3vw] max-w-4xl py-8 sm:px-10 sm:py-10 space-y-8 sm:space-y-10 text-center">
        {/* Header */}
        <header className="@container w-full min-w-0 px-4 md:px-0">
          <h1 className="font-boska w-full max-w-full min-w-0 font-black uppercase leading-[0.9] sm:tracking-tight text-[clamp(2rem,calc(100cqw/5.65),8.8125rem)] whitespace-nowrap md:whitespace-normal">
            {personalInfo.fullName}
          </h1>
          <div
            className=" flex items-end justify-between gap-4 px-1 md:px-3 bg-none! border-transparent!"
            style={{
              border: "none",
              backgroundColor: "transparent",
            }}
          >
            <p className="md:text-[10px] text-[9px] uppercase  relative">
              {personalInfo.headline}
            </p>
            <button
              type="button"
              className="text-[10px] relative md:text-[11px]  animated-hover  text-center tracking-normal shrink-0"
              onClick={handleDownloadResume}
            >
              <span className="animated-navbar-line relative">
                download resume
              </span>
            </button>
          </div>
        </header>

        {/* Profile & Contact */}
        <section className="flex flex-col md:flex-row gap-5 md:gap-3 justify-between md:items-end px-4 md:px-0">
          <p className="text-[12.5px] md:text-[9px] lg:text-[11px] leading-tight w-full md:w-3/10 md:text-justify mb-2 md:mb-10 text-center">
            {personalInfo.bio}
          </p>

          <div className="relative w-full aspect-square md:aspect-auto md:size-48 lg:size-68 shrink-0 overflow-hidden bg-neutral-300 md:w-4/10 mb-2 md:-mb-5">
            <Image
              src="/images/_.jpeg"
              alt={personalInfo.fullName}
              fill
              sizes="(min-width: 1024px) 272px, (min-width: 768px) 192px, 100vw"
              className="object-cover object-top  "
            />
          </div>

          <div className="space-y-5 md:pl-2 w-full md:w-3/10 text-start mt-4 md:mt-20">
            <ContactField
              label="Social"
              value={`@${personalInfo.fullName.toUpperCase()}`}
            />
            <ContactField label="Email" value={personalInfo.email} />
            <ContactField label="Address" value={personalInfo.location} />
          </div>
        </section>

        {/* Work Experience */}
        <section className="flex flex-col justify-center gap-2">
          <SectionTitle className="md:-mt-5 mt-2 tracking-tighter text-center md:text-start">
            Work Experience
          </SectionTitle>
          <div className="mt-1 flex flex-col md:flex-row items-center md:items-start text-start gap-6 md:gap-4 flex-wrap md:flex-nowrap px-4 md:px-0">
            {portfolioData.experience.map((job) => (
              <div key={job.company} className="space-y-1">
                <div>
                  <p className="text-[11px] font-bold uppercase leading-snug">
                    {job.company} <span className="font-normal">|</span>{" "}
                    {job.period}
                  </p>
                  <p className="text-[11px] italic">{job.role}</p>
                </div>
                <ul className="text-[10px] leading-relaxed mt-4 pr-0 md:pr-8">
                  {job.description.map((desc, id) => (
                    <ul key={id} className="flex gap-1">
                      - <li>{desc}</li>
                    </ul>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Languages, Skills, Education */}
        <section className="flex flex-col md:flex-row gap-8 md:gap-0 justify-between items-center md:items-center p-0 md:p-6 pl-0 pb-24 md:pb-0 px-6 md:px-0">
          <div className="w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-start">
            <SectionTitle className="tracking-tighter text-3xl md:text-4xl">
              Languages
            </SectionTitle>
            <ul className="mt-2 md:mt-3 flex flex-col justify-center items-stretch py-2 w-full max-w-[280px]">
              {languages.map((lang) => (
                <li
                  key={lang.name}
                  className="gap-y-1 md:gap-y-1.5 gap-x-2 flex justify-between items-center w-full"
                >
                  <p className="text-[12px] md:text-[11px]">{lang.name}</p>
                  <ProficiencyDots level={lang.level} />
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:block">
            <SectionTitle className="text-4xl">Skills</SectionTitle>
            <ul className=" flex flex-col justify-center items-start mt-4 pr-3 list-disc marker:text-[8px]">
              {skills.map((skill) => (
                <li key={skill} className="text-[11px] font-medium lowercase">
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full md:w-auto flex flex-col items-center md:items-start text-center md:text-start">
            <SectionTitle className="mb-3 md:mb-5 text-3xl md:text-4xl">
              Education
            </SectionTitle>
            <ul className="flex flex-col justify-center items-stretch gap-4 w-full max-w-[280px]">
              {portfolioData.education.map((entry, i) => (
                <li key={`${entry.institution}-${i}`} className="w-full">
                  <div className="flex items-center justify-between gap-6 w-full">
                    <p className="text-[11px] md:text-[11px] text-left font-bold uppercase leading-snug">
                      {entry.institution}
                    </p>
                    <p className="text-[11px] md:text-[11px] font-bold shrink-0">
                      {entry.period}
                    </p>
                  </div>
                  <p className="text-[10px] md:text-[11px] italic mt-1 text-start">
                    [{entry.degree}]
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </article>
  );
}
