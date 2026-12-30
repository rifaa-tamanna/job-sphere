"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Search,
  Wallet,
} from "lucide-react"

import { getJobs } from "@/lib/api/jobs"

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
  status: string
  deadline: string
  posted?: string
}

const fontClass = "font-[family-name:var(--font-space-mono)]"

const JOBS_PER_PAGE = 9

function getJobId(job: JobDocument) {
  return typeof job._id === "string" ? job._id : (job._id?.$oid ?? "")
}

function formatSalary(job: JobDocument) {
  const min = job.minSalary
  const max = job.maxSalary

  if (!min && !max) return "Negotiable"

  const range = min && max ? `${min} - ${max}` : `${min || max}`

  return `${range}${job.salaryFrequency ? ` / ${job.salaryFrequency}` : ""}`
}

function formatType(type: string) {
  if (!type) return "Not specified"

  return type.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
}

export default function PublicJobsPage() {
  const [jobs, setJobs] = useState<JobDocument[]>([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All Categories")
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let isMounted = true

    async function fetchJobs() {
      try {
        setLoading(true)
        setError("")

        const data = await getJobs()

        if (isMounted) {
          setJobs(Array.isArray(data) ? data : [])
        }
      } catch {
        if (isMounted) {
          setError("Unable to load jobs. Please try again.")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchJobs()

    return () => {
      isMounted = false
    }
  }, [])

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(jobs.map((job) => job.category).filter(Boolean)),
    ]

    return ["All Categories", ...uniqueCategories]
  }, [jobs])

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const isActive = job.status?.toLowerCase() === "active"

      const matchesSearch = [job.title, job.company, job.location, job.category]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim())

      const matchesCategory =
        category === "All Categories" || job.category === category

      return isActive && matchesSearch && matchesCategory
    })
  }, [jobs, search, category])

  // Pagination
  const totalPages = Math.ceil(filteredJobs.length / JOBS_PER_PAGE)

  const paginatedJobs = useMemo(() => {
    const startIndex = (currentPage - 1) * JOBS_PER_PAGE

    return filteredJobs.slice(startIndex, startIndex + JOBS_PER_PAGE)
  }, [filteredJobs, currentPage])

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  )

  const handleSearch = (value: string) => {
    setSearch(value)
    setCurrentPage(1)
  }

  const handleCategory = (value: string) => {
    setCategory(value)
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return

    setCurrentPage(page)

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <main
      className={`mx-auto my-8 min-h-[calc(100vh-10rem)] w-full max-w-[1400px] overflow-x-clip rounded-xl border border-[#D6D4CE] bg-[#F8F7F3] px-4 py-8 shadow-sm sm:my-10 sm:px-6 lg:my-12 lg:px-8 lg:py-10 dark:border-[#383A40] dark:bg-[#191A1E] ${fontClass}`}
    >
      {/* Page Heading */}
      <div className="border-b border-[#D6D4CE] pb-7 dark:border-[#383A40]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[2px] text-[#7D9B78] uppercase">
              Career Opportunities
            </p>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#25262B] sm:text-3xl lg:text-4xl dark:text-[#EAE7DE]">
              Find Your Next Job
            </h1>

            <p className="mt-3 max-w-xl text-xs leading-6 text-[#777980] dark:text-[#A5A5A2]">
              Explore opportunities, discover companies and find a role that
              matches your career goals.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#777980] dark:text-[#A5A5A2]">
            <BriefcaseBusiness className="size-4" />

            <span>
              {loading
                ? "Loading jobs..."
                : `${filteredJobs.length} jobs available`}
            </span>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="mt-7 rounded-xl border border-[#D6D4CE] bg-white p-4 shadow-sm sm:p-5 dark:border-[#383A40] dark:bg-[#202126]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_240px]">
          <div className="relative">
            <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#92939A]" />

            <input
              type="text"
              value={search}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search by job title, company or location..."
              className="h-11 w-full rounded-lg border border-[#D6D4CE] bg-[#F8F7F3] pr-4 pl-10 text-xs text-[#25262B] transition-colors outline-none placeholder:text-[#92939A] focus:border-[#7D9B78] dark:border-[#44464B] dark:bg-[#191A1E] dark:text-[#EAE7DE]"
            />
          </div>

          <select
            value={category}
            onChange={(event) => handleCategory(event.target.value)}
            className="h-11 w-full rounded-lg border border-[#D6D4CE] bg-[#F8F7F3] px-4 text-xs text-[#373940] transition-colors outline-none focus:border-[#7D9B78] dark:border-[#44464B] dark:bg-[#191A1E] dark:text-[#D6D4CE]"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Job Listings */}
      <section className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#25262B] dark:text-[#EAE7DE]">
              Latest Opportunities
            </h2>

            <p className="mt-1 text-[10px] text-[#92939A]">
              Browse available positions
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="h-[390px] animate-pulse rounded-[22px] border border-[#D6D4CE] bg-[#5D5C5C] dark:border-[#303137] dark:bg-[#202126]"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-xl border border-[#D6D4CE] bg-white p-10 text-center dark:border-[#383A40] dark:bg-[#202126]">
            <p className="text-xs text-[#777980]">{error}</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#D6D4CE] bg-white px-5 py-16 text-center dark:border-[#383A40] dark:bg-[#202126]">
            <BriefcaseBusiness className="mx-auto size-8 text-[#92939A]" />

            <h3 className="mt-4 text-sm font-bold text-[#25262B] dark:text-[#EAE7DE]">
              No jobs found
            </h3>

            <p className="mt-2 text-xs text-[#777980] dark:text-[#A5A5A2]">
              Try changing your search or category filter.
            </p>
          </div>
        ) : (
          <>
            {/* Cards */}
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:gap-5 xl:grid-cols-3">
              {paginatedJobs.map((job) => {
                const jobId = getJobId(job)

                return (
                  <article
                    key={jobId}
                    className="group relative flex min-h-[390px] min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#D6D4CE] bg-[#5D5C5C] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#A5A39C] hover:bg-[#666565] hover:shadow-[0_20px_60px_-35px_rgba(0,0,0,0.4)] sm:p-6 dark:border-[#303137] dark:bg-[#111216]/80 dark:hover:border-[#55565F] dark:hover:bg-[#1B1C20] dark:hover:shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)]"
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white dark:border-[#383A40] dark:bg-[#24252B] dark:text-[#D5D1C7]">
                        <Building2 size={20} strokeWidth={1.8} />
                      </span>

                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[9px] font-bold tracking-wide text-white dark:border-[#383A40] dark:bg-[#24252B] dark:text-[#A9C39F]">
                        ACTIVE
                      </span>
                    </div>

                    {/* Job Title */}
                    <div className="mt-5">
                      <p className="text-[10px] font-semibold tracking-wide text-[#D0CEC6] dark:text-[#92939A]">
                        {job.company}
                      </p>

                      <h3 className="mt-2 line-clamp-2 text-base leading-6 font-semibold text-white dark:text-[#EAE7DE]">
                        {job.title}
                      </h3>

                      <span className="mt-3 inline-flex rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[9px] font-medium text-[#E0DED8] dark:border-[#383A40] dark:bg-[#24252B] dark:text-[#A5A5A2]">
                        {job.category || "General"}
                      </span>
                    </div>

                    {/* Job Information */}
                    <div className="mt-5 space-y-3 border-t border-white/15 pt-5 dark:border-[#303137]">
                      <div className="flex items-center gap-2.5 text-[10px] text-[#E0DED8] dark:text-[#A5A5A2]">
                        <MapPin className="size-3.5 shrink-0" />

                        <span className="truncate">
                          {job.isRemote
                            ? "Remote"
                            : job.location || "Location not specified"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 text-[10px] text-[#E0DED8] dark:text-[#A5A5A2]">
                        <BriefcaseBusiness className="size-3.5 shrink-0" />

                        <span>{formatType(job.Type)}</span>
                      </div>

                      <div className="flex items-center gap-2.5 text-[10px] text-[#E0DED8] dark:text-[#A5A5A2]">
                        <Wallet className="size-3.5 shrink-0" />

                        <span className="break-words">{formatSalary(job)}</span>
                      </div>
                    </div>

                    {/* View Details */}
                    <div className="mt-auto pt-7">
                      <Link
                        href={`/jobs/${jobId}`}
                        className="group/button flex h-11 w-full items-center justify-between rounded-xl bg-white px-4 text-[11px] font-semibold text-[#25262B] transition duration-300 hover:bg-[#EAE9E3] dark:bg-[#E5E2D9] dark:text-[#202126] dark:hover:bg-white"
                      >
                        View Details
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover/button:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#D6D4CE] pt-7 sm:flex-row dark:border-[#383A40]">
                <p className="text-[10px] text-[#777980] dark:text-[#A5A5A2]">
                  Showing{" "}
                  <span className="font-bold text-[#25262B] dark:text-[#EAE7DE]">
                    {(currentPage - 1) * JOBS_PER_PAGE + 1}
                  </span>
                  {" - "}
                  <span className="font-bold text-[#25262B] dark:text-[#EAE7DE]">
                    {Math.min(currentPage * JOBS_PER_PAGE, filteredJobs.length)}
                  </span>
                  {" of "}
                  <span className="font-bold text-[#25262B] dark:text-[#EAE7DE]">
                    {filteredJobs.length}
                  </span>
                  {" jobs"}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="flex size-9 items-center justify-center rounded-lg border border-[#D6D4CE] bg-white text-[#25262B] transition duration-200 hover:border-[#A5A39C] hover:bg-[#EAE9E3] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#383A40] dark:bg-[#202126] dark:text-[#EAE7DE] dark:hover:bg-[#303137]"
                    aria-label="Previous page"
                  >
                    <ArrowLeft size={15} />
                  </button>

                  {pageNumbers.map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={currentPage === page ? "page" : undefined}
                      className={`flex size-9 items-center justify-center rounded-lg border text-[11px] font-semibold transition duration-200 ${
                        currentPage === page
                          ? "border-white/60 bg-[#666565] text-white shadow-sm dark:border-[#55565F] dark:bg-[#292A30] dark:text-[#EAE7DE]"
                          : "border-[#D6D4CE] bg-white text-[#55575F] hover:border-[#A5A39C] hover:bg-[#EAE9E3] dark:border-[#383A40] dark:bg-[#202126] dark:text-[#A5A5A2] dark:hover:bg-[#303137]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="flex size-9 items-center justify-center rounded-lg border border-[#D6D4CE] bg-white text-[#25262B] transition duration-200 hover:border-[#A5A39C] hover:bg-[#EAE9E3] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#383A40] dark:bg-[#202126] dark:text-[#EAE7DE] dark:hover:bg-[#303137]"
                    aria-label="Next page"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  )
}
