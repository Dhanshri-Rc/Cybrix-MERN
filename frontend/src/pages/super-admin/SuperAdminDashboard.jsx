import { Navigate } from "react-router-dom";
export default function SuperAdminPage() {
    return <Navigate replace to={'/super-admin/sub-admins'}/>;
}
