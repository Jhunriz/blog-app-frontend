import type { ReactNode } from "react";

export interface RouteBaseProps<T = ReactNode> {
    children: T | null;
}