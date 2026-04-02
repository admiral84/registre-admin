// app/users/page.jsx

import { getUsers } from "@/app/actions/users";
import Users from "./Users";

export default async function Page() {
  const users = await getUsers();

  return <Users initialUsers={users} />;
}