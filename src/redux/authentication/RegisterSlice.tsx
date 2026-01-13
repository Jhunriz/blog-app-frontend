import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

interface RegisterState {
    loading: boolean;
    error: string | null;
    message: string | null;
}

const initialState: RegisterState = {
    loading: false,
    error: null,
    message: null,
};

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const registerUser = createAsyncThunk<
    string,
    { name: string; email: string; password: string; password_confirmation: string },
    { rejectValue: string }
>("register/registerUser", async (userData, thunkAPI) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/register`, userData);
        return response.data.message;
    } catch (err: any) {
        return thunkAPI.rejectWithValue(err.response?.data?.message || "Registration failed");
    }
});


const registerSlice = createSlice({
    name: "register",
    initialState,
    reducers: {
        clearRegisterState: (state) => {
            state.loading = false;
            state.error = null;
            state.message = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.message = null;
            })
            .addCase(registerUser.fulfilled, (state, action: PayloadAction<string>) => {
                state.loading = false;
                state.message = action.payload;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Something went wrong";
            });
    },
});

export const { clearRegisterState } = registerSlice.actions;
export default registerSlice.reducer;
