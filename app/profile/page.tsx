"use client"

import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const user = session?.user as any

  const [researches, setResearches] = useState([])
  const [documents, setDocuments] = useState([])

  useEffect(() => {
    if (!user?.id) return

    const fetchData = async () => {
      const res1 = await fetch(`/api/my-research`)
      const data1 = await res1.json()

      const res2 = await fetch(`/api/my-documents`)
      const data2 = await res2.json()

      setResearches(data1)
      setDocuments(data2)
    }

    fetchData()
  }, [user?.id])

  if (status === "loading") return <p>กำลังโหลด...</p>
  if (!session) return <p>กรุณาเข้าสู่ระบบ</p>

  return (
    <div className="container page">

      {/* TITLE */}
      <h1 style={{
        fontSize: 26,
        fontWeight: 800,
        marginBottom: 16
      }}>
        👤 โปรไฟล์ของฉัน
      </h1>

      {/* HEADER PROFILE */}
      <div className="card" style={{
        marginBottom: 20,
        padding: 20,
        borderLeft: "5px solid #3b82f6"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700 }}>
              👤 {user?.name}
            </h1>
            <p style={{ color: "#666", marginTop: 4 }}>
              {user?.email}
            </p>
          </div>

          <div style={{
            padding: "6px 12px",
            borderRadius: 999,
            background: user?.role === "ADMIN" ? "#8b5cf6" : "#10b981",
            color: "white",
            fontSize: 12,
            height: "fit-content"
          }}>
            {user?.role}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 12,
        marginBottom: 20
      }}>
        <div className="card" style={{ textAlign: "center" }}>
          <h2>{researches.length}</h2>
          <p style={{ color: "#666" }}>งานวิจัย</p>
        </div>

        <div className="card" style={{ textAlign: "center" }}>
          <h2>{documents.length}</h2>
          <p style={{ color: "#666" }}>ไฟล์อัปโหลด</p>
        </div>
      </div>

      {/* RESEARCH */}
      {/* <h2 style={{ marginBottom: 10 }}>📚 งานวิจัยของฉัน</h2>
      <div className="grid-2">
        {researches.length === 0 ? (
          <div className="card">ยังไม่มีงานวิจัย</div>
        ) : (
          researches.map((r: any) => (
            <div
              key={r.id}
              className="card"
              style={{
                borderLeft: "4px solid #22c55e",
                transition: "0.2s",
                cursor: "pointer"
              }}
            >
              <h3 style={{ marginBottom: 6 }}>{r.title}</h3>
              <p style={{ color: "#666", fontSize: 14 }}>
                {r.content || "ไม่มีรายละเอียด"}
              </p>
            </div>
          ))
        )}
      </div> */}

      {/* DOCUMENTS */}

      {/* <h2 style={{ marginTop: 25, marginBottom: 10 }}>📄 ไฟล์ของฉัน</h2> */}
      {/* <div className="grid-2">
        {documents.length === 0 ? (
          <div className="card">ยังไม่มีไฟล์</div>
        ) : (
          documents.map((d: any) => (
            <div
              key={d.id}
              className="card"
              style={{
                borderLeft: "4px solid #f59e0b",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <h3 style={{ marginBottom: 4 }}>{d.title}</h3>
                <p style={{ fontSize: 12, color: "#666" }}>
                  ไฟล์งานวิจัย
                </p>
              </div>

              <a
                href={d.fileUrl}
                target="_blank"
                style={{
                  padding: "6px 10px",
                  background: "#3b82f6",
                  color: "white",
                  borderRadius: 6,
                  fontSize: 12,
                  textDecoration: "none"
                }}
              >
                เปิดไฟล์
              </a>
            </div>
          ))
        )}
      </div> */}

    </div>
  )
}