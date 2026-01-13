import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';


export interface Comment {
    id: number;
    post_id: number;
    user_id: number;
    comment: string;
    user?: {
        id: number;
        name: string;
    };
}


interface CommentsState {
    comments: Comment[];
    loading: boolean;
    error: string | null;
}

const initialState: CommentsState = {
    comments: [],
    loading: false,
    error: null,
};


export const fetchComments = createAsyncThunk<Comment[], number, { rejectValue: string }>(
    'comments/fetchComments',
    async (postId, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/comment/post/${postId}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            return response.data.data.comments;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


export const createComment = createAsyncThunk<Comment, { post_id: number; comment: string }, { rejectValue: string }>(
    'comments/createComment',
    async (payload, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/comment/store`, payload, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            return response.data.data.comment;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


export const deleteComment = createAsyncThunk<number, number, { rejectValue: string }>(
    'comments/deleteComment',
    async (id, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/comment/delete/${id}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            return id;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

const commentsSlice = createSlice({
    name: 'comments',
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder

            .addCase(fetchComments.pending, state => { state.loading = true; state.error = null; })
            .addCase(fetchComments.fulfilled, (state, action: PayloadAction<Comment[]>) => {
                state.loading = false;
                state.comments = action.payload;
            })
            .addCase(fetchComments.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload ?? 'Failed to fetch comments';
            })

            .addCase(createComment.fulfilled, (state, action: PayloadAction<Comment>) => {
                state.comments.push(action.payload);
            })

            .addCase(deleteComment.fulfilled, (state, action: PayloadAction<number>) => {
                state.comments = state.comments.filter(c => c.id !== action.payload);
            });
    }
});

export default commentsSlice.reducer;
