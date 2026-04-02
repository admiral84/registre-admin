// app/classe/[id_class]/page.jsx

import { getStudentsByClassId } from "@/app/actions/eleve";
import ClasseDetailsClient from "./ClasseDetailsClient";
import { classData } from "../classData";

export default async function Page({ params }) {
  const { id_class } = await params; // ✅ مهم

  const students = await getStudentsByClassId(id_class);

  const classLookup = classData.reduce((acc, curr) => {
    acc[curr.id_class] = curr.libelle;
    return acc;
  }, {});

  const classLibelle =
    classLookup[id_class] || "غير معروف";

  return (
    <ClasseDetailsClient
      initialStudents={students}
      classLibelle={classLibelle}
    />
  );
}