import { Navigate } from "react-router-dom";
import type { RouteBaseProps } from "../interface/interface";

const GuestRoute = ({ children }: RouteBaseProps) => {
    const token = sessionStorage.getItem("token");
    return token ? <Navigate to="/Home" replace /> : <>{children}</>;
};

export default GuestRoute;
