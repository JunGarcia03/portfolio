export default function ResumePage() {
  return (
    <div className="flex h-screen flex-col">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h1 className="text-lg font-semibold">Resume</h1>
        <a
          href="/resume.pdf"
          download
          className="rounded-md border px-3 py-1.5 text-sm font-medium hover:opacity-80"
        >
          Download PDF
        </a>
      </div>
      <iframe src="/resume.pdf" className="w-full flex-1" title="Juniel Garcia's Resume" />
    </div>
  )
}