import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchMyPosts, createPost, type Post } from '../../redux/post/PostSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks/Hooks';
import { Button, Container, Row, Col, Card, Form, Spinner } from 'react-bootstrap';

export default function MyBlog() {
    const dispatch = useAppDispatch();
    const { posts = [], loading, error } = useAppSelector(state => state.posts);

    const [newPost, setNewPost] = useState({ title: '', content: '' });
    const [posting, setPosting] = useState(false);

    console.log(posts)

    useEffect(() => {
        dispatch(fetchMyPosts());
    }, [dispatch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newPost.title.trim() && !newPost.content.trim()) return;

        try {
            setPosting(true);
            await dispatch(createPost(newPost)).unwrap();
            setNewPost({ title: '', content: '' });
            dispatch(fetchMyPosts());
        } catch (err) {
            console.error('Failed to create post:', err);
        } finally {
            setPosting(false);
        }
    };

    if (loading && posts.length === 0) return <p>Loading your posts...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <Container className="my-5">
            <h2 className="mb-4 text-center">My Blog Posts</h2>
            <Card className="mb-4 p-3 shadow-sm">
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-2">
                        <Form.Control
                            type="text"
                            placeholder="Post title"
                            value={newPost.title}
                            onChange={e => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                            required
                        />
                    </Form.Group>
                    <Button type="submit" variant="primary" disabled={posting}>
                        {posting ? <Spinner animation="border" size="sm" /> : 'Post'}
                    </Button>
                </Form>
            </Card>

            <Row sm={1} md={3} className="g-4">
                {posts.length > 0 ? (
                    posts.map((post: Post) => (
                        <Col key={post.id} className='py-2'>
                            <Card className="h-100 shadow-sm">
                                <Card.Body>
                                    <Card.Title>{post.title}</Card.Title>
                                    <Card.Subtitle className="mb-2 text-muted pb-2">
                                        by {post.author ?? 'Unknown'}
                                    </Card.Subtitle>
                                    <p>{post.excerpt}</p>
                                    <Link to={`/post/${post.id}`}
                                        state={{ title: post.title }}
                                        className="card-link">
                                        Read More
                                    </Link>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <p className="text-center">You have no posts yet.</p>
                )}
            </Row>
        </Container>
    );
}
