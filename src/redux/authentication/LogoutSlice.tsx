import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { RootState } from "../Store";

interface LogoutState {
    loading: boolean;
    error: string | null;
    success: boolean;
}

const initialState: LogoutState = {
    loading: false,
    error: null,
    success: false,
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const logoutUser = createAsyncThunk<
    void,
    void,
    { rejectValue: string; state: RootState }
>("logout/logoutUser", async (_, thunkAPI) => {
    const token = thunkAPI.getState().Login.token;
    if (!token) return thunkAPI.rejectWithValue("No token found");

    try {
        await axios.post(
            `${API_BASE_URL}/logout`,
            {},
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );


        sessionStorage.removeItem("token");
    } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Logout failed");
    }
});

const logoutSlice = createSlice({
    name: "logout",
    initialState,
    reducers: {
        resetLogoutState: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(logoutUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.loading = false;
                state.error = null;
                state.success = true;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
                state.success = false;
            });
    },
});

export const { resetLogoutState } = logoutSlice.actions;
export default logoutSlice.reducer;
