
import { Navigate } from "react-router-dom";
import type { RouteBaseProps } from "../interface/interface";

const ProtectedRoute = ({ children }: RouteBaseProps) => {
    const token = sessionStorage.getItem("token");
    return token ? <>{children}</> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
