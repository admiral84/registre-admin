import { getAllStudents } from "@/app/actions/eleve";
import EleveClient from "./EleveClient";

export default async function Page() {
  const students = await getAllStudents();

  return <EleveClient initialStudents={students} />;
}