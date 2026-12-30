"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { applyForJob } from "@/lib/actions/applications"

export function ApplyJobButton({
  jobId,
  disabled = false,
}: {
  jobId: string
  disabled?: boolean
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [message, setMessage] = useState("")

  const handleApply = () => {
    setMessage("")

    startTransition(async () => {
      const result = await applyForJob(jobId)

      if (!result.success) {
        setMessage(result.error || "Something went wrong.")
        return
      }

      setMessage(result.message || "Application submitted!")
      router.refresh()
    })
  }

  return (
    <div>
      <Button
        onClick={handleApply}
        disabled={disabled || isPending}
        className="mt-7 h-11 w-full rounded-lg bg-[#7D9B78] font-bold text-white hover:bg-[#6B8967] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Submitting..." : "Apply Now"}
      </Button>

      {message && (
        <p className="mt-3 text-center text-xs leading-5 text-[#777980] dark:text-[#A5A5A2]">
          {message}
        </p>
      )}
    </div>
  )
}
