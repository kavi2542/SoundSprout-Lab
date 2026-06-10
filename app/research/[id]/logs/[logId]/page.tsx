"use client"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

type Comment = {
  id: string
  content: string
  createdAt: string
  authorId: string
  author: { name: string }
}

type Log = {
  id: string
  growthRate: number
  notes?: string
  imageUrl?: string
  createdAt: string
}

export default function LogDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { data: session } = useSession()
  const user = session?.user as any
  const [log, setLog] = useState<Log | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [submitting, setSubmitting] = useState(false)

  const load = async () => {
    const res = await fetch(`/api/research/${params.id}/logs/${params.logId}`)
    if (res.ok) setLog(await res.json())
    const cRes = await fetch(`/api/research/${params.id}/logs/${params.logId}/comments`)
    if (cRes.ok) setComments(await cRes.json())
    setLoading(false)
  }

  useEffect(() => { load() }, [params.id, params.logId])

  const submitComment = async () => {
    if (!newComment.trim()) return
    setSubmitting(true)
    await fetch(`/api/research/${params.id}/logs/${params.logId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: newComment }),
    })
    setNewComment("")
    load()
    setSubmitting(false)
  }

  const deleteComment = async (commentId: string) => {
    if (!confirm("ลบความคิดเห็นนี้?")) return
    await fetch(`/api/research/${params.id}/logs/${params.logId}/comments`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ commentId }),
    })
    load()
  }

  if (loading) return <p style={{ padding: 32 }}>กำลังโหลด...</p>
  if (!log) return <p style={{ padding: 32 }}>ไม่พบข้อมูล</p>

  return (
    <div>
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 เกษตรแล็บ</div>
          <div className="navbar-nav">
            <Link href="/dashboard" className="nav-link">หน้าหลัก</Link>
            <Link href="/research" className="nav-link active">งานวิจัย</Link>
            <Link href="/community" className="nav-link">ชุมชน</Link>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          <button className="btn btn-outline btn-sm" onClick={() => signOut({ callbackUrl: "/" })} style={{ width: "auto" }}>
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page" style={{ maxWidth: 700 }}>
        <button className="btn btn-outline btn-sm" onClick={() => router.back()} style={{ width: "auto", marginBottom: 24 }}>
          ← กลับ
        </button>

        {/* รายละเอียด log */}
        <div className="card" style={{ marginBottom: 16 }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>📊 รายละเอียดการบันทึก</h1>
          <p className="text-sm text-muted" style={{ marginBottom: 24 }}>
            {new Date(log.createdAt).toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <div style={{ background: "var(--gray-50)", borderRadius: 8, padding: 20, marginBottom: 16 }}>
            <p className="text-sm text-muted" style={{ marginBottom: 4 }}>ผลการเติบโต</p>
            <p style={{ fontSize: 48, fontWeight: 700, color: "var(--green-700)", marginBottom: 12 }}>{log.growthRate}%</p>
            <div style={{ height: 12, background: "var(--gray-200)", borderRadius: 99 }}>
              <div style={{ width: `${log.growthRate}%`, height: "100%", background: "var(--green-500)", borderRadius: 99 }} />
            </div>
          </div>

          {log.notes && (
            <div style={{ marginBottom: 16 }}>
              <p className="text-sm text-muted" style={{ marginBottom: 8 }}>หมายเหตุ</p>
              <p style={{ lineHeight: 1.7, background: "var(--gray-50)", borderRadius: 8, padding: 16 }}>{log.notes}</p>
            </div>
          )}

          {log.imageUrl && (
            <div>
              <p className="text-sm text-muted" style={{ marginBottom: 8 }}>รูปภาพประกอบ</p>
              <img src={log.imageUrl} alt="บันทึกรูปภาพ" style={{ width: "100%", borderRadius: 8, objectFit: "cover" }} />
            </div>
          )}
        </div>

        {/* ความคิดเห็น */}
        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
            💬 ความคิดเห็น ({comments.length})
          </h3>

          {comments.length === 0 ? (
            <p className="text-muted text-sm" style={{ marginBottom: 16 }}>ยังไม่มีความคิดเห็น เป็นคนแรกที่แสดงความคิดเห็น!</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
              {comments.map((c) => (
                <div key={c.id} style={{ background: "var(--gray-50)", borderRadius: 8, padding: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--green-600)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>
                          {c.author.name[0]}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 500 }}>{c.author.name}</span>
                        <span className="text-sm text-muted">· {new Date(c.createdAt).toLocaleDateString("th-TH")}</span>
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.6 }}>{c.content}</p>
                    </div>
                    {(user?.id === c.authorId || user?.role === "ADMIN") && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteComment(c.id)}
                        style={{ width: "auto", fontSize: 11, marginLeft: 8 }}
                      >
                        🗑
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* กล่องเขียนความคิดเห็น */}
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submitComment()}
              placeholder="แสดงความคิดเห็น..."
              style={{ flex: 1 }}
            />
            <button
              className="btn btn-primary btn-sm"
              onClick={submitComment}
              disabled={submitting || !newComment.trim()}
              style={{ width: "auto" }}
            >
              ส่ง
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}