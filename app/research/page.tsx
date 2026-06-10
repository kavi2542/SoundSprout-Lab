"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"

type Research = {
  id: string
  plantType: string
  morseCode: string
  growthRate: number
  notes?: string
  createdAt: string
  author: { name: string }
}

export default function ResearchPage() {
  const { data: session } = useSession()
  const user = session?.user as any
  const router = useRouter()
  const [data, setData] = useState<Research[]>([])
  const [plantType, setPlantType] = useState("")
  const [morseCode, setMorseCode] = useState("")
  const [loading, setLoading] = useState(true)
  const [ranking, setRanking] = useState<any[]>([])

  const load = async () => {
    setLoading(true)
    const params = new URLSearchParams()
    if (plantType) params.set("plantType", plantType)
    if (morseCode) params.set("morseCode", morseCode)
    const res = await fetch("/api/research?" + params.toString())
    if (res.ok) {
      const result = await res.json()
    
      setData(result)
    
      const counts: any = {}
    
      result.forEach((item: any) => {
        if (!counts[item.morseCode]) {
          counts[item.morseCode] = 0
        }
    
        counts[item.morseCode]++
      })
    
      const sorted = Object.entries(counts)
        .map(([code, count]) => ({
          code,
          count,
        }))
        .sort((a: any, b: any) => b.count - a.count)
    
      setRanking(sorted.slice(0, 3))
    }
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  return (
    <div>
      <nav className="navbar">
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div className="navbar-brand">🌱 SoundSprout Lab</div>
          <div className="navbar-nav">
            <Link href="/dashboard" className="nav-link">หน้าหลัก</Link>
            <Link href="/research" className="nav-link active">งานวิจัย</Link>
            <Link href="/community" className="nav-link">ชุมชน</Link>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="text-sm text-muted">{user?.name}</span>
          <button className="btn btn-outline btn-sm" onClick={() => signOut({ callbackUrl: "/" })}>
            ออกจากระบบ
          </button>
        </div>
      </nav>

      <div className="container page">
        <div className="flex-between mb-24">
          <h1 style={{ fontSize: 22, fontWeight: 700 }}>🔍 ค้นหางานวิจัย</h1>
          <Link href="/research/new" className="btn btn-primary">+ บันทึกผลใหม่</Link>
        </div>

        <div className="card mb-24">
          <div className="grid-2" style={{ gap: 12 }}>
            <div>
              <label>ชนิดพืช</label>
              <input
                value={plantType}
                onChange={(e) => setPlantType(e.target.value)}
                placeholder="เช่น ข้าว"
              />
            </div>
            {/* <div>
              <label>รหัสเสียง (Morse Code)</label>
              <input
                value={morseCode}
                onChange={(e) => setMorseCode(e.target.value)}
                placeholder="เช่น . - . ."
              />
            </div> */}
          </div>
          <button className="btn btn-primary" onClick={load} style={{ marginTop: 16, width: "auto" }}>
            ค้นหา
          </button>
        </div>

        {loading ? (
          <p className="text-muted text-center">กำลังโหลด...</p>
        ) : data.length === 0 ? (
          <p className="text-muted text-center">ไม่พบผลการค้นหา</p>
        ) : (
          <div className="card" style={{ padding: 0 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ชนิดพืช</th>
                  <th>รหัสเสียง</th>
                  <th>ผลเติบโต %</th>
                  <th>บันทึกโดย</th>
                  <th>วันที่</th>
                </tr>
              </thead>
              <tbody>
                {data.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => router.push(`/research/${r.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <td style={{ fontWeight: 500 }}>{r.plantType}</td>
                    <td style={{ fontFamily: "monospace" }}>{r.morseCode}</td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: "var(--gray-100)", borderRadius: 99 }}>
                          <div style={{ width: `${r.growthRate}%`, height: "100%", background: "var(--green-500)", borderRadius: 99 }} />
                        </div>
                        <span style={{ fontSize: 13, minWidth: 36 }}>{r.growthRate}%</span>
                      </div>
                    </td>
                    <td className="text-muted">{r.author.name}</td>
                    <td className="text-muted">{new Date(r.createdAt).toLocaleDateString("th-TH")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}