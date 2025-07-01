import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { LogoutButton } from './AuthComponents';
import { useAuth } from '../contexts/AuthContext';

function NavHeader() {
    const location = useLocation();
    const currentPath = location.pathname;
    const {user} = useAuth();
    
    const isActive = (prefix) => currentPath.startsWith(prefix);

    const isHomeworksActive = isActive("/") && !isActive("/students");
    const isClassActive = isActive("/students");
    
    return (
        <Navbar expand="lg" fixed="top" 
        style={{ 
            backgroundColor: 'var(--color-cont-l)',
            color: 'var(--color-accent)'
        }}>
        <Container className="ms-4">
        <Navbar.Brand className="jersey-font-small" as={Link} to="/">
        Compiti
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-0">
        <Nav.Link as={Link} to="/" className={isHomeworksActive ? "nav-link-active" : "nav-link-inactive"}>
        Homeworks
        </Nav.Link>
        {user.role === "teacher" && (
            <Nav.Link as={Link} to="/students" className={isClassActive ? "nav-link-active ms-2" : "nav-link-inactive ms-2"}>
                Class
            </Nav.Link>
        )}
        </Nav>
        <Nav className="ms-auto">
            <LogoutButton />
        </Nav>
        </Navbar.Collapse>
        </Container>
        </Navbar>
    );
}

export default NavHeader;
