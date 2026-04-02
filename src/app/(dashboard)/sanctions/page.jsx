// app/sanctions/page.jsx

import { getSanctions } from "@/app/actions/sanctions";
import Sanctions from "./Sanctions";

export default async function Page() {
  const sanctions = await getSanctions();

  return <Sanctions initialSanctions={sanctions} />;
}