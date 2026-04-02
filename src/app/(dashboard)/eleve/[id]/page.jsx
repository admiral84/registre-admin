// app/eleve/[id]/page.jsx

import { getStudentById } from "@/app/actions/eleve";
import EleveDetailPage from "./EleveDetailPage";

export default async function Page({ params }) {
  const { id } = await params; // ✅ مهم جدًا

  const student = await getStudentById(id);

  if (!student) {
    return <p>لم يتم العثور على التلميذ</p>;
  }

  return <EleveDetailPage initialStudent={student} />;
}