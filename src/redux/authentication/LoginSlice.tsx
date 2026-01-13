import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";


interface LoginState {
    token: string | null;
    loading: boolean;
    error: string | null;
}


const initialState: LoginState = {
    token: null,
    loading: false,
    error: null,
};


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const loginUser = createAsyncThunk<
    string,
    { email: string; password: string },
    { rejectValue: string }
>("login/loginUser", async (credentials, thunkAPI) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/login`, credentials);
        const token = response.data.data.access_token;
        return token;
    } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Login failed");
    }
});


const loginSlice = createSlice({
    name: "login",
    initialState,
    reducers: {
        logout: (state) => {
            state.token = null;
            state.error = null;
            state.loading = false;
            sessionStorage.removeItem("token");
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action: PayloadAction<string>) => {
                state.loading = false;
                state.token = action.payload;
                sessionStorage.setItem("token", action.payload);
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            });
    },
});

export const { logout } = loginSlice.actions;

export default loginSlice.reducer;
