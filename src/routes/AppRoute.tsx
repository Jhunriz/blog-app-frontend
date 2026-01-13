import MainLayout from "../components/Mainlayout";
import Login from "../pages/authentication/Login";
import Register from "../pages/authentication/Register";
import CreateEditPostPage from "../pages/blog/CreateEditPostPage";
import MyBlog from "../pages/blog/MyBlog";
import PostDetailsPage from "../pages/blog/PostDetailsPage";
import Home from "../pages/home/Home";
import Profile from "../pages/profile/Profile";
import GuestRoute from "./GuestRoute";
import ProtectedRoute from "./ProtectedRoute";
import type { JSX } from "react";

const AppRoute: { path: string; element: JSX.Element }[] = [
    {
        path: "/",
        element: (
            <GuestRoute>
                <Login />
            </GuestRoute>
        ),
    },
    {
        path: "/register",
        element: (
            <GuestRoute>
                <Register />
            </GuestRoute>
        ),
    },
    {
        path: "/Home",
        element: (
            <ProtectedRoute>
                <MainLayout>
                    <Home />
                </MainLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: "/post",
        element: (
            <ProtectedRoute>
                <MainLayout>
                    <CreateEditPostPage />
                </MainLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: "/me",
        element: (
            <ProtectedRoute>
                <MainLayout>
                    <MyBlog />
                </MainLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: "/profile",
        element: (
            <ProtectedRoute>
                <MainLayout>
                    <Profile />
                </MainLayout>
            </ProtectedRoute>
        ),
    },
    {
        path: "/post/:id",
        element: (
            <ProtectedRoute>
                <MainLayout>
                    <PostDetailsPage />
                </MainLayout>
            </ProtectedRoute>
        ),
    },
];

export default AppRoute;
