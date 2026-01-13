import React, { useEffect } from 'react';
import { Container, Row, Col, Navbar, Nav, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../redux/Store';
import { logoutUser, resetLogoutState } from '../redux/authentication/LogoutSlice';

interface MainLayoutProps {
    children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();


    const { loading, error, success } = useSelector((state: RootState) => state.logout);

    const token = useSelector((state: RootState) => state.Login.token);

    const handleLogout = () => {

        if (token) {
            dispatch(logoutUser());
        } else {
            sessionStorage.removeItem('token');
            navigate('/');
        }
    };

    useEffect(() => {
        if (success) {
            dispatch(resetLogoutState());
            navigate('/');
        }
        if (error) {
            console.error('Logout error:', error);
            dispatch(resetLogoutState());
        }
    }, [success, error, dispatch, navigate]);

    return (
        <>
            <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
                <Container>
                    <Navbar.Toggle aria-controls="navbar-nav" />
                    <Navbar.Collapse id="navbar-nav">
                        <Nav className="ms-auto">
                            <Nav.Link className='text-white' as={Link} to="/">
                                Home
                            </Nav.Link>
                            <Nav.Link as={Link} to="/me">
                                Post
                            </Nav.Link>

                            <Nav.Link as={Link} to="/profile">
                                Profile
                            </Nav.Link>

                            <Nav.Link as={Button} variant="link" onClick={handleLogout}>
                                {loading ? 'Logging out...' : 'Logout'}
                            </Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar >

            <Container fluid>
                <Row>
                    <Col lg={12} md={12}>
                        {children}
                    </Col>
                </Row>
            </Container>

            <footer className="bg-light text-center py-3 mt-4">
                &copy; 2026 MyBlog. All rights reserved.
            </footer>
        </>
    );
};

export default MainLayout;