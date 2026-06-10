"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const errMap: Record<string, string> = {
    PENDING: "บัญชีของคุณกำลังรอการอนุมัติจากแอดมิน",
    REJECTED: "บัญชีของคุณถูกปฏิเสธ กรุณาติดต่อผู้ดูแลระบบ",
    CredentialsSignin: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
  }

  const handle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const res = await signIn("credentials", {
      ...form,
      redirect: false,
    })

    setLoading(false)

    if (res?.error) {
      setError(errMap[res.error] ?? "เกิดข้อผิดพลาด")
      return
    }

    router.push("/dashboard")
    router.refresh()
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="text-center">
          <h1>The Morse signals lab </h1>
          <p>เข้าสู่ระบบ</p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={submit}>
          <div>
            <label>อีเมล</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handle}
              required
              autoFocus
            />
          </div>
          <div>
            <label>รหัสผ่าน</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handle}
              required
            />
          </div>
          <button type="submit" disabled={loading}>
            {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>

        <p>
          ยังไม่มีบัญชี?{" "}
          <Link href="/register">สมัครสมาชิก</Link>
        </p>
      </div>
    </div>
  )
}