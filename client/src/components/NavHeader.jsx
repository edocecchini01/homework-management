import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { LogoutButton } from './AuthComponents';

function NavHeader() {
    const location = useLocation();
    const currentPath = location.pathname;
    
    const isActive = (path) => currentPath === path;
    
    const homeworksLinkStyle = isActive("/")
    ? {
        backgroundColor: 'var(--color-use)',
        fontWeight: 'bold',
        color: 'white'
    }
    : {
        backgroundColor: 'transparent',
        fontWeight: 'normal',
        color: 'black'
    };

    const classLinkStyle = isActive("/class")
    ? {
        backgroundColor: 'var(--color-use)',
        fontWeight: 'bold',
        color: 'white'
    }
    : {
        backgroundColor: 'transparent',
        fontWeight: 'normal',
        color: 'black'
    };
    
    return (
        <Navbar expand="lg" fixed="top" 
        style={{ 
            backgroundColor: 'var(--color-cont-l)',
            color: 'var(--color-accent)'
        }}>
        <Container className="ms-4">
        <Navbar.Brand as={Link} to="/">
        Compiti
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
        <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-0">
        <Nav.Link as={Link} to="/" style={homeworksLinkStyle}>
        Homeworks
        </Nav.Link>
        <Nav.Link as={Link} to="/students" className="ms-2" style={classLinkStyle}>Class</Nav.Link>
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
