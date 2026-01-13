import { useEffect, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks/Hooks';
import { fetchPosts, type Post, updatePost, deletePost } from '../../redux/post/PostSlice';
import { createComment, deleteComment, fetchComments } from '../../redux/comment/CommentSlice';

const PostDetailsPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { comments, loading: commentsLoading } = useAppSelector(state => state.comments);

    const [post, setPost] = useState<Post | null>(null);
    const [commentText, setCommentText] = useState("");

    // Edit State
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");

    const statePost = location.state as { title: string; content: string } | null;

    useEffect(() => {
        if (statePost) {
            setPost({
                id: Number(id),
                title: statePost.title,
                content: statePost.content,
                author: '',
                excerpt: ''
            });
        } else if (id) {
            dispatch(fetchPosts()).then((res: any) => {
                const allPosts = res.payload as Post[];
                const found = allPosts.find(p => p.id === Number(id));
                if (found) setPost(found);
            });
        }
    }, [dispatch, id, statePost]);

    useEffect(() => {
        if (id) {
            dispatch(fetchComments(Number(id)));
        }
    }, [dispatch, id]);

    const handleAddComment = async () => {
        if (!commentText.trim() || !id) return;
        await dispatch(createComment({ post_id: Number(id), comment: commentText }));
        setCommentText("");
    };

    const handleDeleteComment = (commentId: number) => {
        dispatch(deleteComment(commentId));
    };

    // ===== UPDATE POST =====
    const startEdit = () => {
        if (!post) return;
        setEditTitle(post.title);
        setEditContent(post.content ?? "");
        setEditing(true);
    };

    const handleUpdate = async () => {
        if (!post || !id) return;
        const result: any = await dispatch(updatePost({
            id: Number(id),
            title: editTitle,
            content: editContent
        }));

        if (result.meta.requestStatus === 'fulfilled') {
            setPost(result.payload);
            setEditing(false);
        }
    };

    // ===== DELETE POST =====
    const handleDelete = async () => {
        if (!post || !id) return;
        await dispatch(deletePost(Number(id)));
        navigate(-1); // go back after delete
    };

    if (!post) return <p>Loading post...</p>;

    return (
        <div>
            {!editing ? (
                <>
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>

                    <button className="btn btn-warning btn-sm me-2" onClick={startEdit}>
                        Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={handleDelete}>
                        Delete
                    </button>
                    <hr />
                </>
            ) : (
                <>
                    <input
                        className="form-control mb-2"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <textarea
                        className="form-control mb-2"
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                    />

                    <button className="btn btn-success btn-sm me-2" onClick={handleUpdate}>
                        Save
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditing(false)}>
                        Cancel
                    </button>
                    <hr />
                </>
            )}

            <h4>Comments</h4>
            {commentsLoading ? (
                <p>Loading comments...</p>
            ) : comments.length > 0 ? (
                comments.map(c => (
                    <div key={c.id} className="d-flex align-items-center mb-2">
                        <strong className="me-2">{c.user?.name || 'Unknown'}:</strong>
                        <span className="me-2">{c.comment || ''}</span>
                        <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDeleteComment(c.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            ) : (
                <p>No comments yet.</p>
            )}

            <div className="form-group mt-3">
                <textarea
                    className="form-control"
                    placeholder="Leave a comment..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                />
                <button className="btn btn-primary mt-2" onClick={handleAddComment}>Comment</button>
            </div>
        </div>
    );
};

export default PostDetailsPage;
