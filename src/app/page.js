"use client";

import "./home.css";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { studentNumber, getClasseNumber, getNumberOfAbsent } from "@/lib/firestore";

const data = [
  { name: "الإثنين", value: 6 },
  { name: "الثلاثاء", value: 10 },
  { name: "الأربعاء", value: 4 },
  { name: "الخميس", value: 7 },
  { name: "الجمعة", value: 9 },
  { name: "السبت", value: 8 },
];

export default function Home() {
  const [classCount, setClassCount] = useState(0);
  const [absentCount, setAbsentCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ✅ call Firestore helper functions directly
        const [classNum, absentNum, studentNum] = await Promise.all([
          getClasseNumber(),
          getNumberOfAbsent(),
          studentNumber(),
        ]);

        setClassCount(classNum);
        setAbsentCount(absentNum);
        setStudentCount(studentNum);

      } catch (error) {
        console.error("Erreur chargement dashboard :", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="app rtl">
      <main className="main">
        <section className="content">
          <h1>لوحة التحكم</h1>

          {/* Stats */}
          <div className="stats">
            <div className="stat-card">
              <p>غيابات اليوم</p>
              <h2>{absentCount}</h2>
            </div>
            <div className="stat-card">
              <p>أقسام</p>
              <h2>{classCount}</h2>
            </div>
            <div className="stat-card alert">
              <p>العدد الجملي للتلاميذ</p>
              <h2>{studentCount}</h2>
            </div>
          </div>

          {/* Chart */}
          <div className="chart-box">
            <h3>إحصائيات الغيابات الأسبوعية</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#4f7cff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>
    </div>
  );
}