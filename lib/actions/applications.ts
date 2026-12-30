"use server"

import { headers } from "next/headers"
import { MongoClient, ObjectId } from "mongodb"
import { auth } from "@/lib/auth"

let clientPromise: Promise<MongoClient> | null = null

async function getDatabase() {
  const uri = process.env.BETTER_AUTH_MONGODB_URI

  if (!uri) {
    throw new Error("MongoDB connection URI is missing")
  }

  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect()
  }

  const client = await clientPromise
  return client.db("jobSphere")
}

export async function applyForJob(jobId: string) {
  try {
    // Verify logged-in user
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      return {
        success: false,
        error: "Please sign in to apply for this job.",
      }
    }

    // Verify seeker role
    const role = (session.user as typeof session.user & { role?: string }).role

    if (role !== "seeker") {
      return {
        success: false,
        error: "Only job seekers can apply for jobs.",
      }
    }

    if (!ObjectId.isValid(jobId)) {
      return {
        success: false,
        error: "Invalid job ID.",
      }
    }

    const database = await getDatabase()

    const jobs = database.collection("jobs")
    const applications = database.collection("applications")

    // Find job
    const job = await jobs.findOne({
      _id: new ObjectId(jobId),
    })

    if (!job) {
      return {
        success: false,
        error: "Job not found.",
      }
    }

    if (job.status?.toLowerCase() !== "active") {
      return {
        success: false,
        error: "This job is no longer accepting applications.",
      }
    }

    // Prevent recruiter from applying to own job
    if (job.recruiterId === session.user.id) {
      return {
        success: false,
        error: "You cannot apply to your own job.",
      }
    }

    // Check application deadline
    if (job.deadline) {
      const today = new Date().toISOString().split("T")[0]

      if (job.deadline < today) {
        return {
          success: false,
          error: "The application deadline has passed.",
        }
      }
    }

    // Prevent duplicate applications at database level
    await applications.createIndex({ jobId: 1, seekerId: 1 }, { unique: true })

    const application = {
      jobId: new ObjectId(jobId),
      seekerId: session.user.id,
      recruiterId: job.recruiterId,
      status: "pending",
      appliedAt: new Date(),
    }

    await applications.insertOne(application)

    // Update total applicants
    await jobs.updateOne(
      { _id: new ObjectId(jobId) },
      { $inc: { applicants: 1 } }
    )

    return {
      success: true,
      message: "Your application has been submitted successfully.",
    }
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) {
      return {
        success: false,
        error: "You have already applied for this job.",
      }
    }

    console.error("Apply for job error:", error)

    return {
      success: false,
      error: "Failed to submit your application. Please try again.",
    }
  }
}
