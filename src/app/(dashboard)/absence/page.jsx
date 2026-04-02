// app/absence/page.jsx

import { getAbsentStudents } from "@/app/actions/absence";
import Absence from "./Absence";

export default async function Page() {
  const eleves = await getAbsentStudents(); // ✅ server side

  return <Absence initialEleves={eleves} />;
}