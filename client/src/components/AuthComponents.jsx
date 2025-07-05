import { useState } from "react";
import { Form, Button, Row, Col, Alert, Container } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import { ConfirmModal } from "./Utils";

function LoginForm() {
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await login(credentials);
    } catch (err) {
      setError(err.message || 'Error during the login, check the credentials!');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
    <h1 className="jersey-font text-center">Compiti</h1>
    <Container className="mt-5 d-flex align-items-center justify-content-center">
      <Row className="w-100 justify-content-center">
        <Col md={4}>
          <div className="card">
            <div className="card-body p-4"
            style={{ backgroundColor: 'var(--color-cont)' }}>
              
              {error && <Alert variant="danger">{error}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email:</Form.Label>
                  <Form.Control
                    type="email"
                    name="username"
                    value={credentials.username}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password:</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    disabled={loading}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="w-50"
                  disabled={loading}
                  style={{ backgroundColor: 'var(--color-use)', color: 'black' }}
                >
                  {loading ? 'Please wait...' : 'Login'}
                </Button>
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </>
  );
}

function LogoutButton() {
  const { logout, user } = useAuth();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const confirmLogout = async () => {
    await logout();
  };

  return (
    <>
      <ConfirmModal
        show={showLogoutModal}
        onHide={() => setShowLogoutModal(false)}
        onConfirm={confirmLogout}
        title="Logout"
        message={`${user.name}, are you sure you want to exit from your account?`}
        confirmText="Exit"
        variant="danger"
      />
      <Button variant="outline-danger" onClick={() => setShowLogoutModal(true)}>
        Logout
      </Button>
    </>
  );
}

export { LoginForm, LogoutButton };