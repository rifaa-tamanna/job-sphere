
import Link from "next/link"
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Globe2,
  Target,
  Users,
  Zap,
} from "lucide-react"

// Animated background stars
const stars = [
  { top: "18%", left: "8%", size: 3, delay: "0s" },
  { top: "32%", left: "15%", size: 2, delay: "1.2s" },
  { top: "64%", left: "5%", size: 2, delay: "0.6s" },
  { top: "78%", left: "12%", size: 3, delay: "1.8s" },
  { top: "24%", left: "88%", size: 2, delay: "0.9s" },
  { top: "46%", left: "93%", size: 3, delay: "2.1s" },
  { top: "72%", left: "85%", size: 2, delay: "0.3s" },
  { top: "86%", left: "78%", size: 2, delay: "1.5s" },
  { top: "90%", left: "46%", size: 3, delay: "1.1s" },
  { top: "12%", left: "52%", size: 2, delay: "2.4s" },
]

// Statistics
const stats = [
  { value: "50K+", label: "Active Job Listings" },
  { value: "12K+", label: "Companies Hiring" },
  { value: "85K+", label: "Successful Matches" },
  { value: "40+", label: "Countries Reached" },
]

// Features
const features = [
  {
    icon: Target,
    number: "01",
    title: "Find Your Direction",
    description:
      "Discover opportunities that match your skills, interests, and career ambitions.",
  },
  {
    icon: Users,
    number: "02",
    title: "Connect With Talent",
    description:
      "We bring talented professionals and forward-thinking companies together.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Move Forward Faster",
    description:
      "Simplify your job search and take the next step toward your professional goals.",
  },
]

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-b border-[#D6D4CE] bg-[#F8F7F3] dark:border-[#383A40] dark:bg-[#0E0F12]"
    >
      {/* Background glow + animated stars */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Top glow */}
        <div className="absolute left-1/2 top-[-140px] h-[380px] w-[780px] -translate-x-1/2 rounded-full bg-[#24252A]/5 blur-3xl dark:bg-white/5" />

        {/* Bottom glow */}
        <div className="absolute bottom-[-220px] left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-[#24252A]/[0.07] blur-3xl dark:bg-white/[0.08]" />

        {/* Stars */}
        {stars.map((star, index) => (
          <span
            key={index}
            className="absolute rounded-full bg-[#24252A]/20 dark:bg-white/30"
            style={{
              top: star.top,
              left: star.left,
              height: star.size,
              width: star.size,
              animation: `hero-pulse 3.5s ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">

        {/* Section heading */}
        <div className="mb-16">
          <div className="mb-7 flex max-w-2xl items-center gap-4">
            <span className="h-px flex-1 bg-[#D6D4CE] dark:bg-[#414249]" />

            <span className="shrink-0 rounded-full border border-[#D6D4CE] bg-white px-4 py-2 font-[family-name:var(--font-space-mono)] text-[11px] font-bold tracking-wider text-[#565860] dark:border-[#44464B] dark:bg-[#191A1E] dark:text-[#C5C2B9]">
              ABOUT JOBSPHERE
            </span>

            <span className="h-px flex-1 bg-[#D6D4CE] dark:bg-[#414249]" />
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-2xl text-[38px] font-bold leading-[1.08] tracking-[-2px] text-[#24252A] sm:text-[52px] lg:text-[60px] dark:text-[#F1EEE6]">
              More Than Just a{" "}
              <span className="text-[#888A91] dark:text-[#85878F]">
                Job Board.
              </span>
              <br />
              A Better Way Forward.
            </h2>

            <p className="max-w-xl text-[15px] leading-8 text-[#777980] sm:text-base dark:text-[#A5A5A2] lg:pb-2">
              At JobSphere, we believe everyone deserves an opportunity to
              build a meaningful career. We make finding the right job and
              discovering the right talent simpler, smarter, and more
              accessible.
            </p>
          </div>
        </div>

        {/* Main About Content */}
        <div className="grid gap-5 lg:grid-cols-12">

          {/* Main Feature */}
          <div className="group relative overflow-hidden rounded-3xl border border-[#D6D4CE] bg-white p-7 sm:p-10 lg:col-span-7 dark:border-[#383A40] dark:bg-[#191A1E]">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#24252A]/[0.04] blur-3xl transition duration-500 group-hover:bg-[#24252A]/[0.08] dark:bg-white/[0.035] dark:group-hover:bg-white/[0.07]" />

            <div className="relative flex h-full flex-col justify-between gap-16">
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D6D4CE] bg-[#F8F7F3] dark:border-[#44464B] dark:bg-[#24252A]">
                  <BriefcaseBusiness
                    size={22}
                    strokeWidth={1.6}
                    className="text-[#565860] dark:text-[#E5E2D9]"
                  />
                </div>

                <span className="font-[family-name:var(--font-space-mono)] text-[11px] font-bold tracking-[2px] text-[#92939A]">
                  WHO WE ARE
                </span>

                <h3 className="mt-4 max-w-lg text-3xl font-bold leading-tight tracking-[-1.2px] text-[#24252A] sm:text-4xl dark:text-[#F1EEE6]">
                  Connecting People With Possibilities.
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[#777980] sm:text-base dark:text-[#A5A5A2]">
                  JobSphere is a modern career platform built to bridge the gap
                  between ambitious job seekers and companies looking for
                  exceptional talent. From your first application to your next
                  big career move, we're here to make every opportunity count.
                </p>
              </div>

              <Link
                href="/jobs"
                className="group/link inline-flex w-fit items-center gap-3 rounded-full bg-[#25262B] px-6 py-3.5 text-sm font-semibold text-[#F2F0E9] transition duration-300 hover:bg-[#41434A] dark:bg-[#E5E2D9] dark:text-[#202126] dark:hover:bg-white"
              >
                Explore Opportunities
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                />
              </Link>
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">

            {/* Mission */}
            <div className="rounded-3xl border border-[#D6D4CE] bg-white p-7 sm:p-8 dark:border-[#383A40] dark:bg-[#191A1E]">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F0EB] dark:bg-[#24252A]">
                  <Target
                    size={21}
                    className="text-[#565860] dark:text-[#E5E2D9]"
                  />
                </div>

                <span className="font-[family-name:var(--font-space-mono)] text-xs text-[#92939A]">
                  01 / MISSION
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#24252A] dark:text-[#F1EEE6]">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#777980] dark:text-[#A5A5A2]">
                To empower job seekers and employers with a seamless platform
                that makes meaningful professional connections possible.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-3xl border border-[#D6D4CE] bg-white p-7 sm:p-8 dark:border-[#383A40] dark:bg-[#191A1E]">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1F0EB] dark:bg-[#24252A]">
                  <Globe2
                    size={21}
                    className="text-[#565860] dark:text-[#E5E2D9]"
                  />
                </div>

                <span className="font-[family-name:var(--font-space-mono)] text-xs text-[#92939A]">
                  02 / VISION
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#24252A] dark:text-[#F1EEE6]">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#777980] dark:text-[#A5A5A2]">
                To create a world where talent meets opportunity without
                boundaries, and everyone can build a career they love.
              </p>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="mt-6 grid grid-cols-2 overflow-hidden rounded-3xl border border-[#D6D4CE] bg-white sm:grid-cols-4 dark:border-[#383A40] dark:bg-[#191A1E]">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-[#E4E2DC] px-5 py-8 text-center dark:border-[#383A40] sm:py-10 ${
                index % 2 === 0 ? "border-r" : ""
              } ${
                index < 2 ? "border-b sm:border-b-0" : ""
              } ${
                index === 1 ? "sm:border-r" : ""
              } ${
                index === 2 ? "sm:border-r" : ""
              }`}
            >
              <h3 className="text-3xl font-bold tracking-[-1.5px] text-[#24252A] sm:text-4xl dark:text-[#F1EEE6]">
                {stat.value}
              </h3>

              <p className="mt-2 font-[family-name:var(--font-space-mono)] text-[10px] font-bold tracking-wide text-[#888A91] sm:text-xs dark:text-[#A5A5A2]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-24">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-[family-name:var(--font-space-mono)] text-[11px] font-bold tracking-[2px] text-[#92939A]">
                WHAT MAKES US DIFFERENT
              </span>

              <h3 className="mt-4 text-3xl font-bold tracking-[-1.5px] text-[#24252A] sm:text-4xl dark:text-[#F1EEE6]">
                Built Around Your Growth.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#777980] dark:text-[#A5A5A2]">
              Everything we build is designed to make your career journey
              easier and more rewarding.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.number}
                  className="group rounded-2xl border border-[#D6D4CE] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#92939A] dark:border-[#383A40] dark:bg-[#191A1E] dark:hover:border-[#666870]"
                >
                  <div className="mb-9 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F0EB] transition-colors group-hover:bg-[#E8E7E1] dark:bg-[#24252A] dark:group-hover:bg-[#303137]">
                      <Icon
                        size={22}
                        strokeWidth={1.6}
                        className="text-[#565860] dark:text-[#E5E2D9]"
                      />
                    </div>

                    <span className="font-[family-name:var(--font-space-mono)] text-xs text-[#92939A]">
                      {feature.number}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#24252A] dark:text-[#F1EEE6]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[#777980] dark:text-[#A5A5A2]">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 flex flex-col items-center justify-between gap-7 rounded-3xl border border-[#D6D4CE] bg-white px-7 py-10 text-center sm:px-12 lg:flex-row lg:text-left dark:border-[#383A40] dark:bg-[#191A1E]">
          <div>
            <span className="font-[family-name:var(--font-space-mono)] text-[11px] font-bold tracking-[2px] text-[#92939A]">
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h3 className="mt-3 text-2xl font-bold tracking-[-1px] text-[#24252A] sm:text-3xl dark:text-[#F1EEE6]">
              Ready to find your next opportunity?
            </h3>

            <p className="mt-3 text-sm text-[#777980] dark:text-[#A5A5A2]">
              Your next great career move could be one click away.
            </p>
          </div>

          <Link
            href="/jobs"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#25262B] px-7 py-4 text-sm font-semibold text-[#F2F0E9] transition duration-300 hover:bg-[#41434A] dark:bg-[#E5E2D9] dark:text-[#202126] dark:hover:bg-white"
          >
            Find a Job
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  )
}
