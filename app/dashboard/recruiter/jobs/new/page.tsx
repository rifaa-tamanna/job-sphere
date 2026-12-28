"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import type { ComponentProps, ComponentType, FormEvent, ReactNode } from "react"
import Link from "next/link"

import {
  ArrowLeft,
  ArrowUpRight,
  Banknote,
  Building2,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  FileText,
  Globe2,
  MapPin,
  Plus,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { createJob } from "@/lib/actions/jobs"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

const JOBS_PER_PAGE = 6

const fontClass = "font-[family-name:var(--font-space-mono)]"

const jobTypes = ["Full-time", "Part-time", "Contract", "Internship"]

const jobCategories = [
  "Engineering & Tech",
  "Design & Creative",
  "Marketing & Sales",
  "Customer Support",
  "Finance & Legal",
  "Operations",
  "Healthcare",
  "Education",
  "Other",
]

const salaryFrequencies = [
  "per hour",
  "per day",
  "per week",
  "per month",
  "per year",
]

const labelClasses = `${fontClass} text-[11px] font-bold uppercase tracking-[1px] text-[#565860] dark:text-[#B9B8B2]`

const inputClasses = `${fontClass} h-12 w-full rounded-lg border border-[#D6D4CE] bg-[#FBFAF7] px-4 text-sm text-[#25262B] shadow-none transition-all placeholder:text-[#A5A39C] hover:border-[#96938B] focus-visible:border-[#777980] focus-visible:ring-2 focus-visible:ring-[#777980]/15 dark:border-[#414249] dark:bg-[#25262B] dark:text-[#EAE7DE] dark:placeholder:text-[#777980] dark:hover:border-[#777980] dark:focus-visible:border-[#A5A5A2] dark:focus-visible:ring-[#A5A5A2]/15`

const fieldWrapper = "flex min-w-0 flex-col gap-2.5"

const cardClasses =
  "min-w-0 overflow-hidden rounded-xl border border-[#D6D4CE] bg-white shadow-sm shadow-black/[0.02] dark:border-[#383A40] dark:bg-[#202126]"

interface SectionHeadingProps {
  step: string
  title: string
  description: string
  icon: ReactNode
}

function SectionHeading({
  step,
  title,
  description,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="flex items-start gap-4 border-b border-[#E8E6E0] px-5 py-5 sm:px-7 dark:border-[#383A40]">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-[#D6D4CE] bg-[#F5F4EF] text-[#44464D] dark:border-[#44464B] dark:bg-[#303137] dark:text-[#EAE7DE]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`${fontClass} text-[10px] font-bold tracking-[1.5px] text-[#92939A]`}
          >
            STEP {step}
          </span>

          <span className="h-px w-6 bg-[#D6D4CE] dark:bg-[#44464B]" />

          <span
            className={`${fontClass} text-[10px] font-medium tracking-wide text-[#92939A]`}
          >
            JOB DETAILS
          </span>
        </div>

        <h2
          className={`${fontClass} mt-1.5 text-lg font-bold tracking-tight text-[#24252A] sm:text-xl dark:text-[#EAE7DE]`}
        >
          {title}
        </h2>

        <p
          className={`${fontClass} mt-1 text-xs leading-relaxed text-[#777980] sm:text-sm dark:text-[#A5A5A2]`}
        >
          {description}
        </p>
      </div>
    </div>
  )
}

function FieldLabel({
  htmlFor,
  required,
  children,
}: {
  htmlFor: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <Label htmlFor={htmlFor} className={labelClasses}>
      {children}
      {required && <span className="ml-1 text-[#92939A]">*</span>}
    </Label>
  )
}

function IconInput({
  icon: Icon,
  ...props
}: ComponentProps<typeof Input> & {
  icon: ComponentType<{ className?: string }>
}) {
  return (
    <div className="group relative w-full">
      <Icon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#92939A] transition-colors group-focus-within:text-[#44464D] dark:group-focus-within:text-[#EAE7DE]" />
      <Input {...props} className={`${inputClasses} pl-10`} />
    </div>
  )
}

export default function NewJobPage() {
  const router = useRouter()

  const [isRemote, setIsRemote] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) return

    setIsSubmitting(true)

    try {
      const formData = new FormData(event.currentTarget)
      const data = Object.fromEntries(formData.entries())

      const jobData = {
        title: data.title,
        company: data.company,
        category: data.category,
        Type: data.jobType,
        isRemote,
        location: data.location,
        deadline: data.deadline,
        minSalary: data.minSalary,
        maxSalary: data.maxSalary,
        salaryFrequency: data.frequency,
        responsibilities: data.responsibilities,
        requirements: data.qualifications,
      }

      const result = await createJob(jobData)
      console.log("Created Job ID:", result.insertedId)

      if (
        result &&
        typeof result === "object" &&
        (("success" in result && result.success === false) ||
          ("error" in result && result.error))
      ) {
        throw new Error(
          "error" in result && result.error
            ? String(result.error)
            : "Unable to publish the job. Please try again."
        )
      }

      const response = await fetch(`${BASE_URL}/jobs`, {
        method: "GET",
        cache: "no-store",
      })

      if (!response.ok) {
        throw new Error("Job published, but could not refresh the job list.")
      }

      const updatedJobs = await response.json()

      if (!Array.isArray(updatedJobs)) {
        throw new Error("Could not retrieve the updated job list.")
      }

      const totalJobs = updatedJobs.length
      const lastPage = Math.max(1, Math.ceil(totalJobs / JOBS_PER_PAGE))

      toast.add({
        title: "Job Published",
        description: "Your job has been published successfully.",
      })

      router.push(`/dashboard/recruiter/jobs?page=${lastPage}`)
      router.refresh()
    } catch (error) {
      console.error("Job creation failed:", error)

      toast.add({
        title: "Publish Failed",
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      })

      setIsSubmitting(false)
    }
  }

  return (
    <main
      className={`${fontClass} min-h-screen w-full min-w-0 flex-1 bg-[#F5F4EF] px-4 py-7 text-[#24252A] sm:px-6 lg:px-8 lg:py-9 dark:bg-[#191A1E] dark:text-[#EAE7DE]`}
    >
      <div className="mx-auto w-full max-w-5xl space-y-7">
        {/* Page Header */}
        <section>
          <nav
            aria-label="Breadcrumb"
            className={`${fontClass} mb-6 flex items-center gap-2 text-[11px] text-[#92939A]`}
          >
            <Link
              href="/dashboard/recruiter/jobs"
              className="transition-colors hover:text-[#24252A] dark:hover:text-white"
            >
              Manage Jobs
            </Link>

            <ChevronRight className="size-3" />

            <span className="text-[#565860] dark:text-[#D0CEC6]">
              Create New Listing
            </span>
          </nav>

          <div className="flex flex-col justify-between gap-5 border-b border-[#D6D4CE] pb-7 sm:flex-row sm:items-end dark:border-[#383A40]">
            <div className="min-w-0">
              <div
                className={`${fontClass} mb-3 flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-[#777980] uppercase dark:text-[#A5A5A2]`}
              >
                <span className="size-2 rounded-full bg-[#92938B]" />
                Recruiter Portal
              </div>

              <h1
                className={`${fontClass} text-3xl font-bold tracking-[-1.5px] text-[#24252A] sm:text-4xl lg:text-[42px] dark:text-[#EAE7DE]`}
              >
                Post a New Job
              </h1>

              <p
                className={`${fontClass} mt-3 max-w-xl text-sm leading-relaxed text-[#777980] dark:text-[#A5A5A2]`}
              >
                Create a new opportunity and connect with talented
                professionals. Fill in the details to publish your listing.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-lg border border-[#D6D4CE] bg-white px-4 py-3 dark:border-[#414249] dark:bg-[#222329]">
              <div className="flex size-10 items-center justify-center rounded-lg bg-[#F0EFEA] text-[#44464D] dark:bg-[#303137] dark:text-[#EAE7DE]">
                <BriefcaseBusiness className="size-5" />
              </div>

              <div>
                <p
                  className={`${fontClass} text-[11px] font-bold tracking-wide`}
                >
                  NEW LISTING
                </p>
                <p className={`${fontClass} mt-1 text-xs text-[#92939A]`}>
                  Job publication form
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Form */}
        <form id="new-job-form" onSubmit={handleSubmit} className="space-y-5">
          {/* Basic Information */}
          <section className={cardClasses}>
            <SectionHeading
              step="01"
              title="Basic Information"
              description="Start with the essential details about the position."
              icon={<BriefcaseBusiness className="size-5" />}
            />

            <div className="space-y-6 p-5 sm:p-7">
              <div className={fieldWrapper}>
                <FieldLabel htmlFor="job-title" required>
                  Job Title
                </FieldLabel>

                <Input
                  id="job-title"
                  name="title"
                  required
                  placeholder="e.g. Senior Frontend Developer"
                  className={inputClasses}
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className={fieldWrapper}>
                  <FieldLabel htmlFor="company-name" required>
                    Company Name
                  </FieldLabel>

                  <IconInput
                    id="company-name"
                    name="company"
                    required
                    icon={Building2}
                    placeholder="Enter company name"
                  />
                </div>

                <div className={fieldWrapper}>
                  <FieldLabel htmlFor="job-category" required>
                    Job Category
                  </FieldLabel>

                  <Select name="category" required>
                    <SelectTrigger
                      id="job-category"
                      className={`${inputClasses} flex items-center justify-between font-normal data-[placeholder]:text-[#A5A39C] dark:data-[placeholder]:text-[#777980]`}
                    >
                      <SelectValue placeholder="Select job category" />
                    </SelectTrigger>

                    <SelectContent
                      className={`${fontClass} rounded-lg border border-[#D6D4CE] bg-white text-[#25262B] shadow-md dark:border-[#414249] dark:bg-[#222329] dark:text-[#EAE7DE]`}
                    >
                      {jobCategories.map((category) => (
                        <SelectItem
                          key={category}
                          value={category}
                          className="cursor-pointer text-sm focus:bg-[#F0EFEA] focus:text-[#25262B] dark:focus:bg-[#303137] dark:focus:text-[#EAE7DE]"
                        >
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className={fieldWrapper}>
                <FieldLabel htmlFor="job-type-0" required>
                  Employment Type
                </FieldLabel>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {jobTypes.map((type, index) => (
                    <label key={type} className="cursor-pointer">
                      <input
                        id={`job-type-${index}`}
                        type="radio"
                        name="jobType"
                        value={type}
                        defaultChecked={index === 0}
                        required={index === 0}
                        className="peer sr-only"
                      />

                      <span
                        className={`${fontClass} flex h-12 items-center justify-center rounded-lg border border-[#D6D4CE] bg-[#F8F7F3] px-2 text-sm font-medium text-[#777980] transition-all peer-checked:border-[#777980] peer-checked:bg-[#EAE8E1] peer-checked:text-[#24252A] peer-focus-visible:ring-2 peer-focus-visible:ring-[#777980]/20 hover:border-[#96938B] dark:border-[#414249] dark:bg-[#25262B] dark:text-[#A5A5A2] dark:peer-checked:border-[#A5A5A2] dark:peer-checked:bg-[#35363C] dark:peer-checked:text-[#EAE7DE] dark:hover:border-[#777980]`}
                      >
                        {type}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Location & Compensation */}
          <section className={cardClasses}>
            <SectionHeading
              step="02"
              title="Location & Compensation"
              description="Set the work location, salary range and application deadline."
              icon={<Globe2 className="size-5" />}
            />

            <div className="space-y-7 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4 rounded-lg border border-[#D6D4CE] bg-[#F8F7F3] p-4 sm:p-5 dark:border-[#414249] dark:bg-[#25262B]">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#EAE8E1] text-[#44464D] dark:bg-[#35363C] dark:text-[#EAE7DE]">
                    <Globe2 className="size-5" />
                  </div>

                  <div>
                    <p className={`${fontClass} text-sm font-semibold`}>
                      Remote Work Allowed
                    </p>
                    <p className={`${fontClass} mt-1 text-xs text-[#92939A]`}>
                      Allow candidates to work remotely
                    </p>
                  </div>
                </div>

                <Switch
                  checked={isRemote}
                  onCheckedChange={setIsRemote}
                  aria-label="Remote work allowed"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className={fieldWrapper}>
                  <FieldLabel htmlFor="job-location" required>
                    Job Location
                  </FieldLabel>

                  <IconInput
                    id="job-location"
                    name="location"
                    required
                    icon={MapPin}
                    placeholder="e.g. Dhaka, Bangladesh"
                  />
                </div>

                <div className={fieldWrapper}>
                  <FieldLabel htmlFor="application-deadline">
                    Application Deadline
                  </FieldLabel>

                  <IconInput
                    id="application-deadline"
                    name="deadline"
                    type="date"
                    icon={CalendarDays}
                  />
                </div>
              </div>

              <div className="border-t border-[#E5E3DD] pt-6 dark:border-[#383A40]">
                <div className="mb-5">
                  <div className="flex items-center gap-2">
                    <Banknote className="size-4 text-[#777980]" />
                    <h3 className={`${fontClass} text-sm font-bold`}>
                      Salary Details
                    </h3>
                  </div>

                  <p className={`${fontClass} mt-1 text-xs text-[#92939A]`}>
                    Specify the expected compensation for this role.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div className={fieldWrapper}>
                    <FieldLabel htmlFor="min-salary">Minimum Salary</FieldLabel>

                    <IconInput
                      id="min-salary"
                      name="minSalary"
                      type="number"
                      min={0}
                      icon={Banknote}
                      placeholder="e.g. 25000"
                    />
                  </div>

                  <div className={fieldWrapper}>
                    <FieldLabel htmlFor="max-salary">Maximum Salary</FieldLabel>

                    <IconInput
                      id="max-salary"
                      name="maxSalary"
                      type="number"
                      min={0}
                      icon={Banknote}
                      placeholder="e.g. 50000"
                    />
                  </div>

                  <div className={fieldWrapper}>
                    <FieldLabel htmlFor="salary-frequency">
                      Salary Frequency
                    </FieldLabel>

                    <Select name="frequency">
                      <SelectTrigger
                        id="salary-frequency"
                        className={`${inputClasses} flex items-center justify-between font-normal data-[placeholder]:text-[#A5A39C] dark:data-[placeholder]:text-[#777980]`}
                      >
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>

                      <SelectContent
                        className={`${fontClass} rounded-lg border border-[#D6D4CE] bg-white text-[#25262B] shadow-md dark:border-[#414249] dark:bg-[#222329] dark:text-[#EAE7DE]`}
                      >
                        {salaryFrequencies.map((frequency) => (
                          <SelectItem
                            key={frequency}
                            value={frequency}
                            className="cursor-pointer text-sm focus:bg-[#F0EFEA] focus:text-[#25262B] dark:focus:bg-[#303137] dark:focus:text-[#EAE7DE]"
                          >
                            {frequency}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Responsibilities & Requirements */}
          <section className={cardClasses}>
            <SectionHeading
              step="03"
              title="Responsibilities & Requirements"
              description="Describe the role and the qualifications candidates should have."
              icon={<FileText className="size-5" />}
            />

            <div className="space-y-6 p-5 sm:p-7">
              <div className={fieldWrapper}>
                <FieldLabel htmlFor="responsibilities" required>
                  Key Responsibilities
                </FieldLabel>

                <Textarea
                  id="responsibilities"
                  name="responsibilities"
                  required
                  placeholder="Describe the main responsibilities and daily tasks..."
                  className={`${fontClass} min-h-40 w-full resize-y rounded-lg border border-[#D6D4CE] bg-[#FBFAF7] px-4 py-3 text-sm text-[#25262B] shadow-none placeholder:text-[#A5A39C] focus-visible:border-[#777980] focus-visible:ring-2 focus-visible:ring-[#777980]/15 dark:border-[#414249] dark:bg-[#25262B] dark:text-[#EAE7DE] dark:placeholder:text-[#777980]`}
                />

                <p className={`${fontClass} text-xs text-[#92939A]`}>
                  Explain what the selected candidate will be responsible for.
                </p>
              </div>

              <div className={fieldWrapper}>
                <FieldLabel htmlFor="qualifications" required>
                  Qualifications & Requirements
                </FieldLabel>

                <Textarea
                  id="qualifications"
                  name="qualifications"
                  required
                  placeholder="Mention required skills, experience and educational qualifications..."
                  className={`${fontClass} min-h-40 w-full resize-y rounded-lg border border-[#D6D4CE] bg-[#FBFAF7] px-4 py-3 text-sm text-[#25262B] shadow-none placeholder:text-[#A5A39C] focus-visible:border-[#777980] focus-visible:ring-2 focus-visible:ring-[#777980]/15 dark:border-[#414249] dark:bg-[#25262B] dark:text-[#EAE7DE] dark:placeholder:text-[#777980]`}
                />

                <p className={`${fontClass} text-xs text-[#92939A]`}>
                  List the skills and experience required for this position.
                </p>
              </div>
            </div>
          </section>

          {/* Publish Section */}
          <section className="flex flex-col gap-5 rounded-xl border border-[#D6D4CE] bg-white p-5 shadow-sm shadow-black/[0.02] sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6 dark:border-[#383A40] dark:bg-[#202126]">
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#F0EFEA] text-[#44464D] dark:bg-[#303137] dark:text-[#EAE7DE]">
                <CheckCircle2 className="size-5" />
              </div>

              <div>
                <p className={`${fontClass} text-sm font-bold`}>
                  Ready to publish your job?
                </p>

                <p
                  className={`${fontClass} mt-1 text-xs leading-relaxed text-[#92939A]`}
                >
                  Review your information before submitting your listing.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <Link
                href="/dashboard/recruiter/jobs"
                className={`${fontClass} flex h-12 items-center justify-center gap-2 rounded-lg border border-[#D6D4CE] px-5 text-xs font-semibold text-[#565860] transition-colors hover:bg-[#F0EFEA] dark:border-[#44464B] dark:text-[#D0CEC6] dark:hover:bg-[#303137]`}
              >
                <ArrowLeft className="size-4" />
                CANCEL
              </Link>

              <Button
                type="submit"
                disabled={isSubmitting}
                className={`${fontClass} group h-12 gap-3 rounded-lg bg-[#25262B] px-7 text-xs font-bold tracking-wide text-[#EAE7DE] shadow-none transition-all hover:-translate-y-0.5 hover:bg-[#44464D] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#E5E2D9] dark:text-[#202126] dark:hover:bg-white`}
              >
                {isSubmitting ? "PUBLISHING..." : "PUBLISH JOB"}

                {!isSubmitting && (
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                )}
              </Button>
            </div>
          </section>
        </form>

        {/* Footer */}
        <div
          className={`${fontClass} flex items-center justify-center gap-2 pb-2 text-center text-[9px] tracking-wide text-[#92939A]`}
        >
          <Plus className="size-3" />
          JOBSPHERE RECRUITER WORKSPACE
        </div>
      </div>
    </main>
  )
}
