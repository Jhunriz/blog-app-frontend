import { useEffect, useState } from 'react';
import { Card, Button, Row, Col, Form, Spinner } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../../redux/hooks/Hooks';
import { fetchProfile, updateProfile } from '../../redux/authentication/ProfileSlice';

export default function Profile() {
    const dispatch = useAppDispatch();
    const { profile, loading } = useAppSelector((state) => state.profile);

    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const [editMode, setEditMode] = useState(false);


    useEffect(() => {
        dispatch(fetchProfile());
    }, [dispatch]);

    useEffect(() => {
        if (profile) {
            setForm({ name: profile.name, email: profile.email, password: '' });
        }
    }, [profile]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!profile) return;

        const payload: any = { name: form.name, email: form.email };
        if (form.password.trim()) payload.password = form.password;

        dispatch(updateProfile({ user_id: profile.id, payload }));
        setEditMode(false);
    };


    if (loading) {
        return (
            <Row className="d-flex justify-content-center mt-4">
                <Spinner animation="border" />
            </Row>
        );
    }

    if (!profile) {
        return (
            <Row className="d-flex justify-content-center mt-4">
                <Col md={6} className="text-center text-danger">
                    Failed to load profile.
                </Col>
            </Row>
        );
    }

    return (
        <Row className="d-flex justify-content-center mt-4">
            <Col md={6}>
                <Card className="p-3 shadow-sm">
                    <Card.Body>
                        <div className="text-center mb-3">
                            {editMode ? (
                                <Form.Control
                                    className="mb-2 text-center"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                />
                            ) : (
                                <h4 className="mb-0">{profile.name}</h4>
                            )}
                        </div>

                        <hr />

                        <Row className="mb-3">
                            <Col xs={4} className="fw-semibold">Email:</Col>
                            <Col>
                                {editMode ? (
                                    <Form.Control
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                ) : (
                                    profile.email
                                )}
                            </Col>
                        </Row>

                        {editMode && (
                            <Row className="mb-3">
                                <Col xs={4} className="fw-semibold">Password:</Col>
                                <Col>
                                    <Form.Control
                                        type="password"
                                        placeholder="Leave blank to keep current password"
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                    />
                                </Col>
                            </Row>
                        )}

                        <div className="d-flex justify-content-end gap-2 mt-3">
                            {editMode ? (
                                <>
                                    <Button variant="success" onClick={handleSubmit} disabled={loading}>
                                        {loading ? 'Updating...' : 'Save'}
                                    </Button>
                                    <Button variant="secondary" onClick={() => setEditMode(false)}>Cancel</Button>
                                </>
                            ) : (
                                <>
                                    <Button variant="primary" onClick={() => setEditMode(true)}>Edit Profile</Button>
                                </>
                            )}
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
    );
}
