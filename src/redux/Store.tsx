import { configureStore } from "@reduxjs/toolkit";
import loginReducer from "./authentication/LoginSlice";
import RegisterReducer from "./authentication/RegisterSlice";
import ProfileReducer from "./authentication/ProfileSlice";
import logoutReducer from "./authentication/LogoutSlice";
import postsReducer from "./post/PostSlice";
import commentsReducer from './comment/CommentSlice'


export const store = configureStore({
    reducer: {
        Login: loginReducer,
        Register: RegisterReducer,
        posts: postsReducer,
        logout: logoutReducer,
        comments: commentsReducer,
        profile: ProfileReducer
    },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;