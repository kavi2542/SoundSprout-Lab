"use client"
import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import Link from "next/link"

type User = {
  id: string
  name: string
  email: string
  education?: string
  interest?: string
  role: string
  status: string
  createdAt: string
}

export default function AdminPage() {
  const { data: session } = useSession()
  const user = session?.user as any
  const [users, setUsers] = useState<User[]>([])
  const [filter, setFilter] = useState<"ALL" | "PENDING" | "APPROVED" | "REJECTED">("ALL")

  const load = async () => {
    const res = await fetch("/api/users")
    if (res.ok) setUsers(await res.json())
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (userId: string, status: "APPROVED" | "REJECTED") => {
    await fetch("/api/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, status }),
    })
    load()
  }

  const filtered = users.filter(
    (u) => u.role !== "ADMIN" && (filter === "ALL" || u.status === filter)
  )
  const pending = users.filter(
    (u) => u.status === "PENDING" && u.role !== "ADMIN"
  ).length

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 SoundSprout Lab</div>
          <div className="navbar-nav">
          <div className="navbar-nav">
  <Link href="/dashboard" className="nav-link">
    หน้าหลัก
  </Link>

  <Link href="/admin" className="nav-link active">
    จัดการผู้ใช้
  </Link>

  <Link href="/admin/documents" className="nav-link">
    เอกสารงานวิจัย
  </Link>
</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          <span className="badge badge-admin">Admin</span>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => signOut({ callbackUrl: "/" })}
          >
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page">
        <div className="flex-between mb-24">
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>🛡 จัดการผู้ใช้</h1>
            {pending > 0 && (
              <p style={{ color: "var(--yellow-500)", fontSize: 14, marginTop: 4 }}>
                ⏳ รอการอนุมัติ {pending} คน
              </p>
            )}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((s) => (
              <button
                key={s}
                className={"btn btn-sm " + (filter === s ? "btn-primary" : "btn-outline")}
                onClick={() => setFilter(s)}
              >
                {s === "ALL" ? "ทั้งหมด" : s === "PENDING" ? "รออนุมัติ" : s === "APPROVED" ? "อนุมัติแล้ว" : "ปฏิเสธแล้ว"}
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>ชื่อ</th>
                <th>อีเมล</th>
                <th>การศึกษา</th>
                <th>ความสนใจ</th>
                <th>วันที่สมัคร</th>
                <th>สถานะ</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-muted" style={{ padding: 32 }}>
                    ไม่มีข้อมูล
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 500 }}>{u.name}</td>
                    <td className="text-muted">{u.email}</td>
                    <td className="text-muted">{u.education ?? "-"}</td>
                    <td className="text-muted">{u.interest ?? "-"}</td>
                    <td className="text-muted">
                      {new Date(u.createdAt).toLocaleDateString("th-TH")}
                    </td>
                    <td>
                      <span className={`badge badge-${u.status.toLowerCase()}`}>
                        {u.status === "PENDING" ? "รออนุมัติ" : u.status === "APPROVED" ? "อนุมัติแล้ว" : "ปฏิเสธแล้ว"}
                      </span>
                    </td>
                    <td>
                      {u.status === "PENDING" && (
                        <div style={{ display: "flex", gap: 6 }}>
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updateStatus(u.id, "APPROVED")}
                          >
                            ✓ อนุมัติ
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => updateStatus(u.id, "REJECTED")}
                          >
                            ✕ ปฏิเสธ
                          </button>
                        </div>
                      )}
                      {u.status !== "PENDING" && (
                        <button
                          className="btn btn-outline btn-sm"
                          onClick={() => updateStatus(u.id, u.status === "APPROVED" ? "REJECTED" : "APPROVED")}
                        >
                          เปลี่ยนสถานะ
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}