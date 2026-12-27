"use client"

import { useState } from "react"
import Image from "next/image"
import { Soup, Dog, Headphones } from "lucide-react"

type Sample = {
  id: string
  label: string
  Icon: typeof Soup
  image: string
  lang: "ja" | "en"
  topic: string
  existingAlt: string
  idealAlt: string
  cosineScore: number
  totalScore: number
  verdict: string
}

const samples: Sample[] = [
  {
    id: "ramen",
    label: "Ramen shop (JA)",
    Icon: Soup,
    image: "/demo/ramen.jpg",
    lang: "ja",
    topic: "トップラーメン店",
    existingAlt: "湯気が立ち上る味噌ラーメン。具材はバター、コーン、チャーシュー、ネギ、メンマ。",
    idealAlt: "湯気を立てた味噌ラーメンのどんぶり。トッピングはバターひとかけ、スイートコーン、チャーシュー、刻みネギ、メンマ。",
    cosineScore: 92,
    totalScore: 90,
    verdict: "Strong match — minimal improvement needed.",
  },
  {
    id: "dog",
    label: "Pet grooming blog (EN)",
    Icon: Dog,
    image: "/demo/dog.jpg",
    lang: "en",
    topic: "Dog grooming services blog",
    existingAlt: "dog.jpg",
    idealAlt: "A golden retriever sitting calmly on a grooming table, freshly washed and brushed, with a groomer's scissors visible in the foreground.",
    cosineScore: 18,
    totalScore: 22,
    verdict: "Needs improvement — alt text doesn't describe the image.",
  },
  {
    id: "headphones",
    label: "Product page (EN)",
    Icon: Headphones,
    image: "/demo/headphones.jpg",
    lang: "en",
    topic: "Premium wireless headphones product page",
    existingAlt: "Blue wireless headphones",
    idealAlt: "Matte navy-blue over-ear wireless headphones with foldable hinges and a USB-C charging case, shown against a white background.",
    cosineScore: 58,
    totalScore: 60,
    verdict: "Moderate — add more specific visual detail.",
  },
]

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs font-medium text-stone-600">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
        <div
          className="h-full rounded-full bg-stone-900 transition-all duration-500"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export function AltScoringDemo() {
  const [activeId, setActiveId] = useState(samples[0].id)
  const active = samples.find((s) => s.id === activeId)!

  return (
    <div className="rounded-lg border border-stone-200 bg-white p-6">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-stone-400">
        Sample results, illustrative of the scoring pipeline
      </p>
      <p className="mb-4 text-sm text-stone-600">
        Gemini generates an ideal description for the image, then cosine similarity scores how close the existing alt text is to it the closer matches score higher.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {samples.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveId(s.id)}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
              s.id === activeId
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-300 text-stone-600 hover:border-stone-500"
            }`}
          >
            <s.Icon className="h-4 w-4" />
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-[180px_1fr]">
        <div className="relative aspect-square overflow-hidden rounded-lg border border-stone-200 bg-stone-50">
          <Image
            src={active.image}
            alt={active.label}
            fill
            className="object-cover"
            sizes="180px"
          />
        </div>

        <div className="space-y-4">
          <p className="text-sm text-stone-500">
            Page topic: <span className="font-medium text-stone-700">{active.topic}</span>
          </p>

          <div className="rounded-md border border-red-200 bg-red-50 p-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-red-700">
              Existing alt text
            </p>
            <p lang={active.lang} className="text-sm text-stone-800">
              {active.existingAlt}
            </p>
          </div>

          <div className="rounded-md border border-green-200 bg-green-50 p-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-green-700">
              Gemini-generated ideal alt text
            </p>
            <p lang={active.lang} className="text-sm text-stone-800">
              {active.idealAlt}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <ScoreBar label="Cosine similarity" value={active.cosineScore} />
            <ScoreBar label="Total score" value={active.totalScore} />
          </div>

          <p className="text-sm font-medium text-stone-700">{active.verdict}</p>
        </div>
      </div>
    </div>
  )
}