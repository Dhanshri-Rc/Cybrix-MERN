// src/app/(admin)/sub-admin/page.tsx
import {Navigate} from "react-router-dom";

export default function SubAdminDashboard() {
  return <Navigate replace to={'/sub-admin/journal-submissions'}/>
}
