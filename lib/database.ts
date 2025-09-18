interface Submission {
  id: string
  department: string
  evaluationPeriod: string
  teamSize: string
  currentProjects: string
  budget: string
  challenges: string
  goals: string
  satisfaction: string
  submittedAt: string
  status: "pending" | "processed" | "reviewed"
}

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "user"
  department?: string
}

// Simulated database storage using localStorage
class DatabaseService {
  private getStorageKey(table: string): string {
    return `empresa_db_${table}`
  }

  // Submissions
  async saveSubmission(submission: Omit<Submission, "id">): Promise<Submission> {
    const submissions = this.getSubmissions()
    const newSubmission: Submission = {
      ...submission,
      id: Date.now().toString(),
      status: "processed",
    }

    submissions.push(newSubmission)
    localStorage.setItem(this.getStorageKey("submissions"), JSON.stringify(submissions))

    return newSubmission
  }

  getSubmissions(): Submission[] {
    const stored = localStorage.getItem(this.getStorageKey("submissions"))
    return stored ? JSON.parse(stored) : []
  }

  getSubmissionById(id: string): Submission | null {
    const submissions = this.getSubmissions()
    return submissions.find((s) => s.id === id) || null
  }

  // Analytics
  getAnalytics() {
    const submissions = this.getSubmissions()

    const departmentCounts = submissions.reduce(
      (acc, sub) => {
        acc[sub.department] = (acc[sub.department] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const satisfactionCounts = submissions.reduce(
      (acc, sub) => {
        acc[sub.satisfaction] = (acc[sub.satisfaction] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return {
      totalSubmissions: submissions.length,
      departmentBreakdown: Object.entries(departmentCounts).map(([name, value]) => ({
        name,
        value,
        color: this.getDepartmentColor(name),
      })),
      satisfactionBreakdown: satisfactionCounts,
      recentSubmissions: submissions
        .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
        .slice(0, 10),
    }
  }

  private getDepartmentColor(department: string): string {
    const colors: Record<string, string> = {
      ventas: "#ef4444",
      marketing: "#f59e0b",
      desarrollo: "#10b981",
      "recursos-humanos": "#3b82f6",
      finanzas: "#8b5cf6",
      operaciones: "#f97316",
      "atencion-cliente": "#06b6d4",
    }
    return colors[department] || "#6b7280"
  }

  // Users
  async authenticateUser(email: string, password: string): Promise<User | null> {
    // Simple authentication - in real app this would be server-side
    if (email === "admin@empresa.com" && password === "admin123") {
      return {
        id: "1",
        email,
        name: "Administrador",
        role: "admin",
      }
    }
    return null
  }
}

export const db = new DatabaseService()
export type { Submission, User }
