"use server"

import { headers } from "next/headers"
import { MongoClient } from "mongodb"
import { auth } from "@/lib/auth"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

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

// Create Job
export async function createJob(
  data: Record<string, FormDataEntryValue | boolean>
) {
  try {
    // Verify logged-in user
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session?.user) {
      throw new Error("Please sign in to publish a job.")
    }

    // Verify recruiter role
    const role = (session.user as typeof session.user & { role?: string }).role

    if (role !== "recruiter") {
      throw new Error("Only recruiters can publish jobs.")
    }

    // Normalize form data
    const normalizedData = Object.fromEntries(
      Object.entries(data).map(([key, value]) => [
        key,
        typeof value === "boolean" ? value : String(value),
      ])
    )

    const database = await getDatabase()
    const jobs = database.collection("jobs")

    const jobData = {
      ...normalizedData,
      recruiterId: session.user.id,
      applicants: 0,
      status: "active",
      createdAt: new Date(),
    }

    const result = await jobs.insertOne(jobData)

    return {
      success: true,
      insertedId: result.insertedId.toString(),
    }
  } catch (error) {
    console.error("Create job error:", error)

    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create job",
    }
  }
}

// Delete Job
export async function deleteJob(id: string) {
  const res = await fetch(`${BASE_URL}/jobs/${id}`, {
    method: "DELETE",
  })

  const result = await res.json()

  if (!res.ok) {
    throw new Error(result.message || "Failed to delete job")
  }

  return result
}
