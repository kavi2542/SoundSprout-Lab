"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [popularPosts, setPopularPosts] = useState<any[]>([]);
  const [morseRanking, setMorseRanking] = useState<any[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => {
    const loadPopularPosts = async () => {
      const res = await fetch("/api/public/community");

      if (!res.ok) return;

      const data = await res.json();

      const sorted = [...data]
        .sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0))
        .slice(0, 4);

      setPopularPosts(sorted);
    };

    loadPopularPosts();
  }, []);
  useEffect(() => {
    const loadRanking = async () => {
      const res = await fetch("/api/public/research");

      if (!res.ok) return;

      const data = await res.json();

      const counts: any = {};

      data.forEach((item: any) => {
        counts[item.morseCode] = (counts[item.morseCode] || 0) + 1;
      });

      const ranking = Object.entries(counts)
        .map(([code, count]) => ({
          code,
          count,
        }))
        .sort((a: any, b: any) => b.count - a.count);

      setMorseRanking(ranking.slice(0, 3));
    };

    loadRanking();
  }, []);
  const handleAudio = (file: string) => {
    const audio = document.getElementById("audioPlayer") as HTMLAudioElement;

    if (playing === file) {
      audio.pause();
      audio.currentTime = 0;
      setPlaying(null);
      return;
    }

    audio.src = file;
    audio.play();
    setPlaying(file);
  };

  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 1000,
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #e5e7eb",
          padding: "16px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <h2 style={{ margin: 0 }}>🌱 SoundSprout Lab</h2>

          <div style={{ display: "flex", gap: 20 }}>
            <a href="/">หน้าแรก</a>
            <a href="#">หมวดหมู่พืช</a>
            <a href="#">การทดลอง</a>
            <a href="#">งานวิจัย</a>
            <a href="#">ชุมชน</a>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <Link href="/login">เข้าสู่ระบบ</Link>
          <Link href="/register">สมัครสมาชิก</Link>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          background:
            "linear-gradient(135deg,#fdfbf7 10%,#fdfbf7 50%,#fdfbf7 100%)",
        }}
      >
        <div
          style={{
            width: "100%",
            //test
            maxWidth: 1500,
            margin: 80,
            padding: "0 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 80,
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: 1, minWidth: 350 }}>
            <h1
              style={{
                fontSize: "4rem",
                lineHeight: 1.2,
                marginBottom: 40,
                marginTop: 100,
              }}
            >
              การศึกษาผลของรหัสมอร์ส
              <br />
              ต่อการงอกและการเจริญเติบโตของ{" "}
              <span style={{ color: "#16a34a" }}>พืช</span>
            </h1>

            <p
              style={{
                fontSize: "1.1rem",
                color: "#6b7280",
                maxWidth: 600,
                lineHeight: 1.8,
              }}
            >
              โครงงานนี้จัดทำขึ้นเพื่อศึกษาประสิทธิภาพการงอกของเมล็ดผักกาดหอมที่ถูกกระตุ้นด้วยคลื่นเสียงรหัสมอร์ส
              ควบคู่กับการสร้างต้นแบบแพลตฟอร์มเว็บไซต์สำหรับแลกเปลี่ยนข้อมูลการทดลองด้านการเกษตร
              โดยจากผลการทดลองพบว่า
              คลื่นเสียงรหัสมอร์สสามารถช่วยเพิ่มอัตราการงอกและความสูงของต้นอ่อนได้อย่างมีนัยสำคัญเมื่อเทียบกับชุดควบคุม
              ซึ่งการใช้รหัสมอร์ส 5 เป็นเวลา 60 นาทีต่อวัน
              ให้ผลลัพธ์ที่มีประสิทธิภาพดีที่สุด
              องค์ความรู้นี้จึงสามารถนำไปต่อยอดใช้ในทางการเกษตรเพื่อลดการใช้สารเคมีเร่งโต
              และเว็บบล็อกนี้จะเป็นพื้นที่ส่วนกลางในการแบ่งปันและพัฒนาองค์ความรู้ด้านการเกษตรปลอดภัยร่วมกันต่อไป
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                marginTop: 30,
              }}
            >
              <Link href="/login">🔬 สำรวจการทดลอง</Link>
              <Link href="/login">ดาวน์โหลดงานวิจัย</Link>
            </div>
            <div
              style={{
                flex: 1,
                minWidth: 350,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  width: "100%",
                  marginRight: -500,
                  marginTop: -500,
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    padding: 30,
                    borderRadius: 20,
                    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
                    width: 350,
                  }}
                >
                  <h2
                    style={{
                      marginTop: 0,
                      marginBottom: 20,
                      textAlign: "center",
                    }}
                  >
                    🔊 ทดลองฟังรหัสมอร์ส
                  </h2>

                  <audio id="audioPlayer" />

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 15,
                    }}
                  >
                    <button onClick={() => handleAudio("/sounds/sounds1.mp3")}>
                      {playing === "/sounds/sounds1.mp3"
                        ? "⏹️ หยุดรหัสมอร์ส 1"
                        : "🔊 รหัสมอร์ส 1"}
                    </button>

                    <button onClick={() => handleAudio("/sounds/sounds3.mp3")}>
                      {playing === "/sounds/sounds3.mp3"
                        ? "⏹️ หยุดรหัสมอร์ส 3"
                        : "🔊 รหัสมอร์ส 3"}
                    </button>

                    <button onClick={() => handleAudio("/sounds/sounds5.mp3")}>
                      {playing === "/sounds/sounds5.mp3"
                        ? "⏹️ หยุดรหัสมอร์ส 5"
                        : "🔊 รหัสมอร์ส 5"}
                    </button>

                    {/* <button
  onClick={() => {
    const audio = document.getElementById(
      "audioPlayer"
    ) as HTMLAudioElement;

    audio.pause();
    audio.currentTime = 0;
  }}
>
  ⏹️ หยุดเสียง
</button> */}

                    <hr />

                    <a
                      href="/sounds/allsounds.zip"
                      download
                      style={{
                        textDecoration: "none",
                        padding: "12px",
                        background: "#16a34a",
                        color: "#fff",
                        borderRadius: "10px",
                        textAlign: "center",
                        fontWeight: "bold",
                        marginTop: 10,
                      }}
                    >
                      📦 ดาวน์โหลดไฟล์เสียงทั้งหมด
                    </a>

                    {/* <a
                      href="/research/research.pdf"
                      download
                      style={{
                        textDecoration: "none",
                        padding: "12px",
                        background: "#2563eb",
                        color: "#fff",
                        borderRadius: "10px",
                        textAlign: "center",
                        fontWeight: "bold",
                      }}
                    >
                      📄 ดาวน์โหลดรายงานวิจัย
                    </a> */}
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 40,
                marginTop: 50,
              }}
            >
              <div>
                {/* <h2>1,234+</h2>
                <p>การทดลอง</p>
              </div>

              <div>
                <h2>567+</h2>
                <p>นักวิจัย</p>
              </div>

              <div>
                <h2>89+</h2>
                <p>สายพันธุ์พืช</p> */}

                {morseRanking.length >= 3 && (
                  <div
                    style={{
                      background: "#fff",
                      padding: 30,
                      borderRadius: 20,
                      marginBottom: 40,
                      boxShadow: "0 10px 25px rgba(0,0,0,.05)",
                    }}
                  >
                    <h2
                      style={{
                        textAlign: "center",
                        marginBottom: 30,
                      }}
                    >
                      🏆 อันดับรหัสมอร์สที่ถูกใช้มากที่สุด
                    </h2>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "flex-end",
                        gap: 20,
                      }}
                    >
                      <div style={{ textAlign: "center" }}>
                        <div>อันดับที่🥈</div>
                        <div>{morseRanking[1].count} ครั้ง</div>

                        <div
                          style={{
                            width: 120,
                            height: 120,
                            background: "#4ade80",
                            color: "#fff",
                            borderRadius: "12px 12px 0 0",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: 40,
                            fontWeight: "bold",
                          }}
                        >
                          {morseRanking[1].code}
                        </div>
                      </div>

                      <div style={{ textAlign: "center" }}>
                        <div>อันดับที่🥇</div>
                        <div>{morseRanking[0].count} ครั้ง</div>

                        <div
                          style={{
                            width: 120,
                            height: 180,
                            background: "#166534",
                            color: "#fff",
                            borderRadius: "12px 12px 0 0",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: 50,
                            fontWeight: "bold",
                          }}
                        >
                          {morseRanking[0].code}
                        </div>
                      </div>

                      <div style={{ textAlign: "center" }}>
                        <div>อันดับที่🥉</div>
                        <div>{morseRanking[2].count} ครั้ง</div>

                        <div
                          style={{
                            width: 120,
                            height: 90,
                            background: "#86efac",
                            color: "#fff",
                            borderRadius: "12px 12px 0 0",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            fontSize: 40,
                            fontWeight: "bold",
                          }}
                        >
                          {morseRanking[2].code}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {/* Step */}
                <section>
                  <div
                    style={{
                      maxWidth: 2000,
                      margin: "0 auto",
                    }}
                  >
                    <h2 style={{ fontSize: 48, marginBottom: 20 }}>Step</h2>

                    <p style={{ color: "#6b7280", marginBottom: 20 }}>
                    การทดลองเร่งประสิทธิภาพการงอกของเมล็ดผักกาดหอมด้วยรหัสมอร์ส โดยจะแบ่งการทดลองเป็นห้าตอน
                    </p>

                    <div
                      style={{
                        display: "flex",
                        gap: 20,
                        overflowX: "auto",
                        paddingBottom: 10,
                      }}
                    >
                      {[
                        {
                          num: "01",
                          title: "การตรวจสอบคุณภาพเมล็ดและการปลูกชุดควบคุม",
                          "desc": [
                            <div>
                             
                            1. นำเมล็ดผักกาดหอม 30 เมล็ดที่มาจากแหล่งเดียวกันมาเพาะโดยสุ่มเมล็ดเป็นกลุ่มเพื่อประเมินคุณภาพโดยเฉลี่ยเป็นระยะเวลา 7 วัน ระหว่างการทดลองจะทำการเก็บข้อมูลโดยการนับจำนวนต้นที่งอกทั้งหมดและคำนวณเป็นค่าความงอกเฉลี่ย
                            <br></br>
                            2. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วันเพื่อเป็นชุดควบคุม ซึ่งเป็นชุดที่ไม่มีการเปิดเสียงรหัสมอร์ส จากนั้นบันทึกผล
                            <br></br>
                            3. หลังจากปลูกไปแล้วจะเก็บข้อมูลทั้ง 7 วันโดยการนับจำนวนการงอก
                            <br></br>
                            4. เปิดไฟ LED สำหรับการเพาะปลูกเพื่อควบคุมสเปกตรัมแสงให้คงที่ เวลา 08.00-16.00
                        
                            </div>
                          ]
                        },
                        {
                          num: "02",
                          title:
                            "การทดลองรหัสมอร์ส 5, 3 และ 1 เป็นระยะเวลา 15 นาที",
                          desc: [
                            <div>
                            1. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วัน โดยระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 5 เป็นเวลา 15 นาทีต่อวัน
                            <br></br>
                            2. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วัน โดยระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 3 เป็นเวลา 15 นาทีต่อวัน
                            <br></br>
                            3. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วัน ระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 1 เป็นเวลา 15 นาทีต่อวัน
                            <br></br>
                            4. การทดลองในแต่ละชุดจะใช้สัญญาณรหัสมอร์สที่มีค่าPitch 500 Hz, ค่าWPM 10 และค่าAmplitude 55 ในการกระตุ้นการงอกของเมล็ด เปิดเสียงตอน 08.00 จนครบเวลา
                            <br></br>
                            5. การเปิดเสียงรหัสมอร์สจะเปิดผ่านลำโพงที่มีระยะห่างจากกล่องโฟมที่ใช้ปลูกเป็นระยะ 15 cm และเปิดเสียงรหัสมอร์สที่ระดับความดัง 65-70 dB เท่ากันทุกชุด
                            <br></br>
                            6. การเก็บข้อมูลจากการนับจำนวนการงอก
                            <br></br>
                            7. ชุดทดลองเปิดไฟLEDสำหรับการเพาะปลูกเพื่อควบคุมสเปกตรัมแสงให้คงที่ เวลา 08.00-16.00
                            </div>
                          ]
                        },
                        {
                          num: "03",
                          title: "การทดลองรหัสมอร์ส 5 เป็นระยะเวลา 30 นาที",
                          desc: [
                            <div>
                            1. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วันระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 5 เป็นเวลา 30 นาทีต่อวัน
                            <br></br>
                            2. ในการทดลองจะใช้สัญญาณรหัสมอร์สที่มีค่าPitch 500 Hz, ค่าWPM 10 และค่าAmplitude 55 ในการกระตุ้นการงอกของเมล็ด เปิดเสียงตอน 08.00 จนครบเวลา
                            <br></br>
                            3. การเปิดเสียงรหัสมอร์สจะเปิดผ่านลำโพงที่มีระยะห่างจากกล่องโฟมที่ใช้ปลูกเป็นระยะ 15 cm และเปิดเสียงรหัสมอร์สที่ระดับความดัง 65-70 dB
                            <br></br>
                            4. เปิดไฟLEDสำหรับการเพาะปลูกเพื่อควบคุมสเปกตรัมแสงให้คงที่ เวลา 08.00-16.00
                            <br></br>
                            5. การเก็บข้อมูลจากการนับจำนวนการงอก
                            
                            </div>
                          ]
                        },
                        {
                          num: "04",
                          title: "การทดลองรหัสมอร์ส 5 เป็นระยะเวลา 45 นาที",
                          desc: [
                            <div>
                            1. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา7วัน ระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 5 เป็นเวลา 45 นาทีต่อวัน
                            <br></br>
                            2. ในการทดลองจะใช้สัญญาณรหัสมอร์สที่มีค่าPitch 500 Hz, ค่าWPM 10 และค่าAmplitude 55 ในการกระตุ้นการงอกของเมล็ด เปิดเสียงตอน 08.00 จนครบเวลา
                            <br></br>
                            3. การเปิดเสียงรหัสมอร์สจะเปิดผ่านลำโพงที่มีระยะห่างจากกล่องโฟมที่ใช้ปลูกเป็นระยะ 15 cm และเปิดเสียงรหัสมอร์สที่ระดับความดัง 65-70 dB
                            <br></br>
                            4. เปิดไฟLEDสำหรับการเพาะปลูกเพื่อควบคุมสเปกตรัมแสงให้คงที่ เวลา 08.00-16.00
                            <br></br>
                            5. การเก็บข้อมูลจากการนับจำนวนการงอก
                            
                            </div>
                          ]
                        },
                        {
                          num: "05",
                          title: "การทดลองรหัสมอร์ส 5 เป็นระยะเวลา 60 นาที",
                          desc: [
                            <div>
                            1. นำเมล็ดผักกาดหอม 30 เมล็ดมาปลูกเป็นระยะเวลา 7 วัน ระหว่างการปลูกจะเปิดเสียงรหัสมอร์ส 5 เป็นเวลา 60 นาทีต่อวัน
                            <br></br>
                            2. ในการทดลองจะใช้สัญญาณรหัสมอร์สที่มีค่าPitch 500 Hz, ค่าWPM 10 และค่าAmplitude 55 ในการกระตุ้นการงอกของเมล็ด เปิดเสียงตอน 08.00 จนครบเวลา
                            <br></br>
                            3. การเปิดเสียงรหัสมอร์สจะเปิดผ่านลำโพงที่มีระยะห่างจากกล่องโฟมที่ใช้ปลูกเป็นระยะ 15 cm และเปิดเสียงรหัสมอร์สที่ระดับความดัง 65-70 dB
                            <br></br>
                            4. เปิดไฟLEDสำหรับการเพาะปลูกเพื่อควบคุมสเปกตรัมแสงให้คงที่ เวลา 08.00-16.00
                            <br></br>
                            5. การเก็บข้อมูลจากการนับจำนวนการงอก
                            </div>
                          ]
                        },
                        {
                          num: "06",
                          title: "สรุปผลการทดลอง",
                          desc: "การปลูกเมล็ดผักกาดหอมโดยใช้สัญญาณเสียงรหัสมอร์สสามารถช่วยเพิ่มประสิทธิภาพการงอกของเมล็ดได้ ซึ่งรหัสที่ให้ผลดีที่สุดเมื่อเทียบกับชุดทดลองอื่นคือ รหัส 5 โดยการเปิดเสียงรหัสนี้สามารถช่วยเพิ่มอัตราการงอกของเมล็ดและความสูงของต้นอ่อนได้ดี เมื่อเทียบกับการเปิดเสียงรหัส 3 และ 1 จากนั้นทำการนำรหัส5ไปต่อยอดที่ระยะเวลาต่างๆซึ่งปรากฏผลว่าการเปิดเสียงรหัส5 ที่เวลา 60 นาทีได้ผลดีสุดเมื่อเทียบกับอีกสองระยะเวลา ด้วยวิธีการปลูกและระยะเวลาการปลูกที่เหมือนกันเป็นเวลา 7 วัน ซึ่งมีการควบคุมเวลาการให้แสงโดยจะเปิดไฟ 8:00-16:00 น. ในทุก ๆ วัน ดังนั้นจากผลการทดลอง สามารถนําไปประยุกต์ใช้ทางการเกษตรได้เพื่อลดการใช้สารเคมีในการเร่งโตและช่วยเพิ่มความปลอดภัยต่อผู้บริโภคได้เป็นอย่างดี",
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          style={{
                            flex: "0 0 300px",
                            background: "#fff",
                            padding: "24px 32px",
                            borderRadius: 20,
                            boxShadow: "0 10px 25px rgba(0,0,0,.05)",
                            textAlign: "left",
                          }}
                        >
                          <h3
                            style={{
                              color: "#16a34a",
                              fontSize: 28,
                              marginBottom: 10,
                            }}
                          >
                            {item.num}
                          </h3>

                          <h4 style={{ marginBottom: 8, fontSize: 20 }}>
                            {item.title}
                          </h4>

                          <div style={{ color: "#6b7280", margin: 0 }}>
                            {item.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </div>
            </div>

            {/* Community */}
            <section
              style={{
                padding: "40px 40px",
              }}
            >
              <div
                style={{
                  maxWidth: 1400,
                  margin: "0 auto",
                }}
              >
                <h2 style={{ fontSize: 40 }}>Community</h2>

                <p
                  style={{
                    color: "#6b7280",
                    marginBottom: 50,
                  }}
                >
                  โพสต์ล่าสุดจากนักวิจัยทั่วประเทศ
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 40,
                    alignItems: "stretch",
                    maxWidth: 1900,
                    width: "200%",
                  }}
                >
                  {popularPosts.map((post) => (
                    <div
                      key={post.id}
                      style={{
                        borderRadius: 20,
                        background: "#fff",
                        padding: 24,
                        boxShadow: "0 10px 30px rgba(0,0,0,.06)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          marginBottom: 16,
                        }}
                      >
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background: "#16a34a",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                          }}
                        >
                          {post.author?.name?.charAt(0)}
                        </div>

                        <div>
                          <div
                            style={{
                              fontWeight: 600,
                              color: "#166534",
                            }}
                          >
                            {post.author?.name}
                          </div>

                          <div
                            style={{
                              fontSize: 12,
                              color: "#6b7280",
                            }}
                          >
                            {new Date(post.createdAt).toLocaleDateString(
                              "th-TH"
                            )}
                          </div>
                        </div>
                      </div>

                      <h3>{post.title}</h3>

                      <p
                        style={{
                          color: "#6b7280",
                          lineHeight: 1.7,
                        }}
                      >
                        {post.content.slice(0, 120)}...
                      </p>

                      <div
                        style={{
                          display: "flex",
                          gap: 20,
                          marginTop: 16,
                        }}
                      >
                        <span>👍 {post.likes?.length || 0}</span>
                        <span>💬 {post.comments?.length || 0}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontSize: 250,
                filter: "drop-shadow(0 20px 40px rgba(0,0,0,.15))",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* 🌱 */}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#111827",
          color: "#fff",
          padding: 40,
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            textAlign: "center",

            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <div>🌱 SoundSprout Lab</div>

          <div>แพลตฟอร์มการทดลองเกษตรกรรมไทย</div>

          <div>© 2569 สงวนสิทธิ์</div>
        </div>
      </footer>
    </div>
  );
}
