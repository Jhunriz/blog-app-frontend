import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Post {
    id: number;
    title: string;
    author: string;
    excerpt: string;
    content?: string;
}

interface PostsState {
    posts: Post[];
    loading: boolean;
    error: string | null;
}

const initialState: PostsState = {
    posts: [],
    loading: false,
    error: null,
};




export const fetchPosts = createAsyncThunk<Post[], void, { rejectValue: string }>(
    'posts/fetchPosts',
    async (_, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/post`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });

            const apiPosts = response.data.data.posts;

            const posts: Post[] = apiPosts.map((post: any) => ({
                id: post.id,
                title: post.title,
                author: post.user?.name || `User ${post.user_id}`,
                excerpt: post.excerpt || post.body?.slice(0, 100) || "",
                content: post.body || post.content || "",
            }));

            return posts;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);



export const createPost = createAsyncThunk<Post, { title: string; content: string }, { rejectValue: string }>(
    'posts/createPost',
    async (payload, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.post(
                `${import.meta.env.VITE_API_BASE_URL}/post/store`,
                payload,
                {
                    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                }
            );

            const post = response.data.data.post;

            if (!post || !post.id) {
                return rejectWithValue('Invalid post data from server');
            }

            return {
                id: post.id,
                title: post.title,
                author: post.user?.name || `User ${post.user_id}`,
                excerpt: post.content?.slice(0, 100) || "",
                content: post.content || "",
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


export const updatePost = createAsyncThunk<Post, { id: number; title: string; content: string }, { rejectValue: string }>(
    'posts/updatePost',
    async ({ id, title, content }, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.put(`${import.meta.env.VITE_API_BASE_URL}/post/update/${id}`, { title, content }, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });

            const post = response.data.post;
            return {
                id: post.id,
                title: post.title,
                author: post.user?.name || `User ${post.user_id}`,
                excerpt: post.content?.slice(0, 100) || "",
                content: post.content,
            };
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

export const fetchMyPosts = createAsyncThunk<Post[], void, { rejectValue: string }>(
    'posts/fetchMyPosts',
    async (_, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/post/my`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });


            const apiPosts = response.data?.data?.post ?? [];

            const posts: Post[] = apiPosts.map((post: any) => ({
                id: post.id,
                title: post.title,
                author: post.user?.name || `User ${post.user_id}`,
                excerpt: post.excerpt || post.content?.slice(0, 100) || "",
                content: post.content || "",
            }));

            return posts;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);



export const deletePost = createAsyncThunk<number, number, { rejectValue: string }>(
    'posts/deletePost',
    async (id, { rejectWithValue }) => {
        try {
            const token = sessionStorage.getItem('token');
            await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/post/delete/${id}`, {
                headers: token ? { Authorization: `Bearer ${token}` } : undefined,
            });
            return id;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);


const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        addPost: (state, action: PayloadAction<Post>) => {
            state.posts.push(action.payload);
        },
        removePost: (state, action: PayloadAction<number>) => {
            state.posts = state.posts.filter(post => post.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder

            .addCase(fetchPosts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => { state.loading = false; state.posts = action.payload; })
            .addCase(fetchPosts.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Failed to fetch posts'; })


            .addCase(createPost.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(createPost.fulfilled, (state, action: PayloadAction<Post>) => { state.loading = false; state.posts.unshift(action.payload); })
            .addCase(createPost.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Failed to create post'; })


            .addCase(updatePost.fulfilled, (state, action: PayloadAction<Post>) => {
                const index = state.posts.findIndex(p => p.id === action.payload.id);
                if (index !== -1) state.posts[index] = action.payload;
            })

            .addCase(fetchMyPosts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchMyPosts.fulfilled, (state, action: PayloadAction<Post[]>) => { state.loading = false; state.posts = action.payload; })
            .addCase(fetchMyPosts.rejected, (state, action) => { state.loading = false; state.error = action.payload ?? 'Failed to fetch posts'; })


            .addCase(deletePost.fulfilled, (state, action: PayloadAction<number>) => {
                state.posts = state.posts.filter(post => post.id !== action.payload);
            });
    },
});

export const { addPost, removePost } = postsSlice.actions;
export default postsSlice.reducer;
