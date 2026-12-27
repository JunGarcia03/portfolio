"use client"

import {
  SiReact, SiPython, SiLangchain, SiAnthropic, SiGooglegemini,
  SiNodedotjs, SiPostgresql, SiDocker, SiKotlin, SiPhp,
  SiJavascript, SiVuedotjs, SiMysql, SiFirebase, SiFastapi, SiGithubactions,
} from "react-icons/si"
import { DiAws, DiJava } from "react-icons/di"

const technologies = [
  { name: "React", Icon: SiReact },
  { name: "Python", Icon: SiPython },
  { name: "LangChain", Icon: SiLangchain },
  { name: "Anthropic Claude", Icon: SiAnthropic },
  { name: "Google Gemini", Icon: SiGooglegemini },
  { name: "FAISS", Icon: null },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "AWS", Icon: DiAws },
  { name: "Docker", Icon: SiDocker },
  { name: "Java", Icon: DiJava },
  { name: "Kotlin", Icon: SiKotlin },
  { name: "PHP", Icon: SiPhp },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Vue", Icon: SiVuedotjs },
  { name: "MySQL", Icon: SiMysql },
  { name: "Firebase", Icon: SiFirebase },
  { name: "FastAPI", Icon: SiFastapi },
  { name: "GitHub Actions", Icon: SiGithubactions },
]

export function LogoMarquee() {
  return (
    <div className="relative overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-10">
        {[...technologies, ...technologies].map((tech, i) => (
          <div key={i} className="flex items-center gap-2 text-stone-500">
            {tech.Icon ? (
              <tech.Icon className="h-6 w-6" />
            ) : (
              <span className="rounded border border-stone-300 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                FAISS
              </span>
            )}
            <span className="whitespace-nowrap text-sm font-medium">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}