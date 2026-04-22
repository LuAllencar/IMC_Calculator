import AuthRoutes from "./AuthRoutes";
import DrawerRoutes from "./DrawerRoutes";
import { useAuth } from "../contexts/AuthContext";

export default function AppRoutes() {
    const { user } = useAuth();
    return user ? <DrawerRoutes /> : <AuthRoutes />;
}