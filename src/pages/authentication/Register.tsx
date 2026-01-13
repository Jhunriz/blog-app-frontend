import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { clearRegisterState, registerUser } from "../../redux/authentication/RegisterSlice";

export default function Register() {
    const dispatch = useDispatch<any>();
    const navigate = useNavigate();

    const { loading, error, message } = useSelector((state: any) => state.Register);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");

    useEffect(() => {
        if (message) {

            setTimeout(() => {
                dispatch(clearRegisterState());
                navigate("/");
            }, 2000);
        }
    }, [message, dispatch, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== passwordConfirmation) {
            alert("Passwords do not match!");
            return;
        }

        dispatch(registerUser({ name, email, password, password_confirmation: passwordConfirmation }));
    };

    return (
        <Container fluid className="vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#f5f5f5" }}>
            <Row className="w-100">
                <Col xs={12} md={6} lg={4} className="mx-auto">
                    <Card className="shadow-lg p-4 rounded-4">
                        <Card.Body>
                            <h3 className="text-center mb-4">Register</h3>

                            {error && <Alert variant="danger">{error}</Alert>}
                            {message && <Alert variant="success">{message}</Alert>}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3" controlId="formName">
                                    <Form.Label>Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter your name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formEmail">
                                    <Form.Label>Email address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="formConfirmPassword">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Confirm password"
                                        value={passwordConfirmation}
                                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Button variant="success" type="submit" className="w-100 mb-3" disabled={loading}>
                                    {loading ? (
                                        <>
                                            <Spinner animation="border" size="sm" /> Registering...
                                        </>
                                    ) : (
                                        "Register"
                                    )}
                                </Button>

                                <div className="text-center">
                                    <Link to="/" style={{ textDecoration: "none" }}>
                                        Already have an account? Login
                                    </Link>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
