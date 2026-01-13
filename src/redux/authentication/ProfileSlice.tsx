import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Profile {
    id: number;
    name: string;
    email: string;
}

interface ProfileState {
    profile: Profile | null;
    loading: boolean;
    error: string | null;
}

const initialState: ProfileState = {
    profile: null,
    loading: false,
    error: null,
};


const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;




export const fetchProfile = createAsyncThunk<Profile, void, { rejectValue: string }>(
    'profile/fetchProfile',
    async (_, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await axios.get(`${API_BASE_URL}/user/profile`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });

            const user = res.data.data.user;


            return {
                id: user.id,
                name: user.name,
                email: user.email,
            };
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);




export const updateProfile = createAsyncThunk<
    Profile,
    { user_id: number; payload: Partial<Profile & { password?: string }> },
    { rejectValue: string }
>(
    'profile/updateProfile',
    async ({ user_id, payload }, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const res = await axios.put(`${API_BASE_URL}/user/update/${user_id}`, payload, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });

            const user = res.data.data;

            return {
                id: user.user_id,
                name: user.name,
                email: user.email,
            };
        } catch (err: any) {
            return rejectWithValue(err.response?.data?.message || err.message);
        }
    }
);




const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            .addCase(fetchProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? action.error.message ?? 'Unable to fetch profile';
                state.profile = null;
            })


            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? action.error.message ?? 'Unable to update profile';
            });
    },
});

export default profileSlice.reducer;
