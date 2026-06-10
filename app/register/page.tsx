"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    education: "",
    interest: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })

    const data = await res.json()
    setLoading(false)

    if (!res.ok) {
      setError(data.error)
      return
    }

    router.push("/pending")
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center">
          <h1>The Morse signals lab </h1>
          <p>🌱 สมัครสมาชิก</p>
          
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div>
            <label>ชื่อ-นามสกุล *</label>
            <input
              name="name"
              value={form.name}
              onChange={handle}
              required
              placeholder="สมชาย ใจดี"
            />
          </div>
          <div>
            <label>อีเมล *</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handle}
              required
              placeholder="example@email.com"
            />
          </div>
          <div>
            <label>รหัสผ่าน *</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handle}
              required
              placeholder="อย่างน้อย 6 ตัวอักษร"
            />
          </div>
          <div>
            <label>ประวัติการศึกษา</label>
            <input
              name="education"
              value={form.education}
              onChange={handle}
              placeholder="เช่น ป.ตรี เกษตรศาสตร์"
            />
          </div>
          <div>
            <label>ความสนใจงานวิจัย</label>
            <input
              name="interest"
              value={form.interest}
              onChange={handle}
              placeholder="เช่น ข้าว, พืชไร่"
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "กำลังสมัคร..." : "สมัครสมาชิก"}
          </button>
        </form>

        <p>
          มีบัญชีแล้ว?{" "}
          <Link href="/login">เข้าสู่ระบบ</Link>
        </p>
      </div>
    </div>
  )
}