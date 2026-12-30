import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Monitor,
  Wallet,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getJobById } from "@/lib/api/jobs"
import { ApplyJobButton } from "@/app/components/ApplyJobButton"

interface JobDocument {
  _id: string | { $oid?: string }
  title: string
  company: string
  category: string
  Type: string
  isRemote: boolean
  location: string
  minSalary: string | number
  maxSalary: string | number
  salaryFrequency: string
  responsibilities: string
  requirements: string
  applicants: number
  status: string
  deadline: string
  posted: string
}

const fontClass = "font-[family-name:var(--font-space-mono)]"

const labelClass =
  "text-[10px] font-bold uppercase tracking-[1px] text-[#92939A] dark:text-[#777980]"

function formatSalary(
  minSalary: string | number,
  maxSalary: string | number,
  frequency: string
) {
  if (!minSalary && !maxSalary) return "Negotiable"

  const min = minSalary || ""
  const max = maxSalary || ""

  const range = min && max ? `${min} - ${max}` : `${min || max}`

  return `${range}${frequency ? ` / ${frequency}` : ""}`
}

function formatDate(date: string) {
  if (!date) return "Not specified"

  const dateOnly = date.match(/^(\d{4})-(\d{2})-(\d{2})$/)

  const parsedDate = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3])
      )
    : new Date(date)

  if (Number.isNaN(parsedDate.getTime())) return date

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  })
}

function formatJobType(type: string) {
  const normalized = type?.toLowerCase().trim()

  const types: Record<string, string> = {
    "full-time": "Full-time",
    "full time": "Full-time",
    "part-time": "Part-time",
    "part time": "Part-time",
    contract: "Contract",
    internship: "Internship",
  }

  return types[normalized] ?? type ?? "Not specified"
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType
  label: string
  value: string
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#D6D4CE] bg-[#F0EFEA] text-[#55575F] dark:border-[#44464B] dark:bg-[#25262B] dark:text-[#C1BEB5]">
        <Icon className="size-4" />
      </span>

      <div className="min-w-0">
        <p className={labelClass}>{label}</p>
        <p className="mt-1 text-xs font-semibold break-words text-[#373940] dark:text-[#D6D4CE]">
          {value}
        </p>
      </div>
    </div>
  )
}

function ContentSection({
  title,
  content,
}: {
  title: string
  content: string
}) {
  if (!content?.trim()) return null

  return (
    <section className="border-t border-[#E4E2DC] pt-6 dark:border-[#303137]">
      <h2 className="text-sm font-bold tracking-wide text-[#25262B] dark:text-[#EAE7DE]">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 whitespace-pre-line text-[#777980] dark:text-[#A5A5A2]">
        {content}
      </p>
    </section>
  )
}

const JobDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params

  let job: JobDocument

  try {
    job = await getJobById(id)
  } catch {
    notFound()
  }

  if (!job) notFound()

  const salary = formatSalary(job.minSalary, job.maxSalary, job.salaryFrequency)

  const isActive = job.status?.toLowerCase() === "active"

  const jobId =
  typeof job._id === "string"
    ? job._id
    : job._id.$oid ?? ""

const canApply = isActive && Boolean(jobId)

  return (
    <main
  className={`mx-auto my-8 min-h-[calc(100vh-10rem)] w-full max-w-[1400px] min-w-0 overflow-x-clip rounded-xl border border-[#D6D4CE] bg-[#F8F7F3] px-4 py-8 shadow-sm sm:my-10 sm:px-6 lg:my-12 lg:px-8 lg:py-10 dark:border-[#383A40] dark:bg-[#191A1E] ${fontClass}`}
>
      {/* Back Navigation */}
      <Link
        href="/jobs"
        className="inline-flex items-center gap-2 text-xs font-bold text-[#777980] transition-colors hover:text-[#25262B] dark:text-[#A5A5A2] dark:hover:text-[#EAE7DE]"
      >
        <ArrowLeft className="size-4" />
        Back to Jobs
      </Link>

      {/* Page Heading */}
      <div className="mt-7 border-b border-[#D6D4CE] pb-7 dark:border-[#383A40]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="rounded-md border-[#D6D4CE] bg-[#F0EFEA] px-2.5 py-1 text-[10px] font-bold text-[#55575F] dark:border-[#44464B] dark:bg-[#25262B] dark:text-[#D6D4CE]"
              >
                {job.category || "General"}
              </Badge>

              <Badge
                variant="outline"
                className={`rounded-md px-2.5 py-1 text-[10px] font-bold ${
                  isActive
                    ? "border-[#A5A39C] bg-[#EAE8E1] text-[#373940] dark:border-[#777980] dark:bg-[#303137] dark:text-[#EAE7DE]"
                    : "border-[#D6D4CE] bg-[#F0EFEA] text-[#777980] dark:border-[#44464B] dark:bg-[#25262B] dark:text-[#92939A]"
                }`}
              >
                <span
                  className={`mr-1.5 inline-block size-1.5 rounded-full ${
                    isActive ? "bg-[#7D9B78]" : "bg-[#92939A]"
                  }`}
                />
                {job.status || "Unknown"}
              </Badge>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight break-words text-[#25262B] sm:text-3xl lg:text-4xl dark:text-[#EAE7DE]">
              {job.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#777980] dark:text-[#A5A5A2]">
              <span className="flex items-center gap-2">
                <Building2 className="size-4" />
                {job.company}
              </span>

              <span className="flex items-center gap-2">
                <MapPin className="size-4" />
                {job.location}
              </span>

              <span className="flex items-center gap-2">
                <Clock3 className="size-4" />
                {job.posted || "Recently posted"}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="flex size-12 items-center justify-center rounded-xl border border-[#D6D4CE] bg-[#F0EFEA] text-[#55575F] dark:border-[#44464B] dark:bg-[#25262B] dark:text-[#C1BEB5]">
              <BriefcaseBusiness className="size-5" />
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
        {/* Left: Job Details */}
        <div className="min-w-0 rounded-xl border border-[#D6D4CE] bg-white p-5 shadow-sm sm:p-7 dark:border-[#383A40] dark:bg-[#191A1E]">
          <div>
            <h2 className="text-base font-bold text-[#25262B] dark:text-[#EAE7DE]">
              Job Overview
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#777980] dark:text-[#A5A5A2]">
              Explore the role, responsibilities and qualifications for this
              opportunity.
            </p>
          </div>

          <div className="my-6 grid grid-cols-1 gap-5 border-y border-[#E4E2DC] py-6 sm:grid-cols-2 dark:border-[#303137]">
            <DetailItem
              icon={BriefcaseBusiness}
              label="Job Type"
              value={formatJobType(job.Type)}
            />

            <DetailItem
              icon={Monitor}
              label="Work Mode"
              value={job.isRemote ? "Remote" : "On-site"}
            />

            <DetailItem
              icon={MapPin}
              label="Location"
              value={job.location || "Not specified"}
            />

            <DetailItem icon={Wallet} label="Salary" value={salary} />

            <DetailItem
              icon={CalendarDays}
              label="Application Deadline"
              value={formatDate(job.deadline)}
            />

            <DetailItem
              icon={Building2}
              label="Company"
              value={job.company || "Not specified"}
            />
          </div>

          <div className="space-y-7">
            <ContentSection
              title="About the Job"
              content={job.responsibilities}
            />

            <ContentSection
              title="Requirements & Qualifications"
              content={job.requirements}
            />
          </div>
        </div>

        {/* Right: Apply Card */}
        <aside className="min-w-0 lg:sticky lg:top-24">
          <div className="rounded-xl border border-[#D6D4CE] bg-white p-5 shadow-sm sm:p-6 dark:border-[#383A40] dark:bg-[#191A1E]">
            <p className={labelClass}>Application</p>

            <h2 className="mt-2 text-lg font-bold text-[#25262B] dark:text-[#EAE7DE]">
              Apply for this job
            </h2>

            <p className="mt-2 text-xs leading-6 text-[#777980] dark:text-[#A5A5A2]">
              Interested in this opportunity? Review the job information before
              applying.
            </p>

            <div className="mt-6 rounded-lg border border-[#D6D4CE] bg-[#F8F7F3] p-4 dark:border-[#44464B] dark:bg-[#25262B]">
              <p className={labelClass}>Salary Range</p>

              <p className="mt-2 text-lg font-bold break-words text-[#25262B] dark:text-[#EAE7DE]">
                {salary}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <DetailItem
                icon={BriefcaseBusiness}
                label="Employment Type"
                value={formatJobType(job.Type)}
              />

              <DetailItem
                icon={MapPin}
                label="Location"
                value={job.location || "Not specified"}
              />

              <DetailItem
                icon={CalendarDays}
                label="Deadline"
                value={formatDate(job.deadline)}
              />
            </div>

            {/* <Button
              disabled
              className="mt-7 h-11 w-full rounded-lg bg-[#7D9B78] font-bold text-white opacity-70"
            >
              Apply Now
            </Button>

            <p className="mt-3 text-center text-[10px] leading-5 text-[#92939A] dark:text-[#777980]">
              Job application functionality will be available soon.
            </p> */}

            <ApplyJobButton
  jobId={jobId}
  disabled={!canApply}
/>

            <div className="mt-5 flex items-start gap-2 border-t border-[#E4E2DC] pt-4 dark:border-[#303137]">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#7D9B78]" />

              <p className="text-[10px] leading-5 text-[#777980] dark:text-[#A5A5A2]">
                Make sure you meet the job requirements before applying.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

export default JobDetailsPage
