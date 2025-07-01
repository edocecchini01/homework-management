import { Button, Container, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Home() {
    const {user} = useAuth();

    const navigate = useNavigate();
  
    const handleNewHomework = () => {
        navigate('/new-homework');
    };
    const handleToGradeHomework = () => {
        navigate('/homeworks?filter=ready');
    };
    const handleAllHomework = () => {
        navigate('/homeworks');
    };
    const handleCloseHomework = () => {
        navigate('/homeworks?filter=close');
    };

    return (
        <>
            <h3 className='ms-4'>Welcome back, {user.name}</h3>
            <div className="main-wrapper">
            <Container className="w-50 p-5 d-flex flex-column gap-3 rounded"
                style={{ backgroundColor: 'var(--color-cont-l)' }}>
                <h5 className="text-center mb-4">Manage homeworks: </h5>
                {user.role === "teacher" ? (
                <>
                    <Button className="w-50 mx-auto mb-3" onClick={handleNewHomework} 
                    style={{ backgroundColor: 'var(--color-use)', color: 'black' }}>
                        <i className="bi bi-plus-square"></i> Create a new homework 
                    </Button>
                    <Button className="w-50 mx-auto mb-3" onClick={handleToGradeHomework}
                    style={{ backgroundColor: 'var(--color-background)', color: 'black' }}>
                        <i className="bi bi-pencil-square"></i> Displays homeworks to be evaluated 
                    </Button>
                    <Button className="w-50 mx-auto mb-3" onClick={handleAllHomework}
                    style={{ backgroundColor: 'var(--color-background)', color: 'black' }}>
                        <i className="bi bi-list-ul"></i> Displays all homeworks 
                    </Button>
                </>
                ) : (
                <>
                    <Button className="w-50 mx-auto mb-3" onClick={handleAllHomework}
                    style={{ backgroundColor: 'var(--color-use)', color: 'black' }}>
                        <i className="bi bi-book"></i> Displays open homeworks
                    </Button>
                    <Button className="w-50 mx-auto mb-3" onClick={handleCloseHomework}
                    style={{ backgroundColor: 'var(--color-background)', color: 'black' }}>
                        <i className="bi bi-journal"></i> Close homeworks history
                    </Button>
                </>
                )}
            </Container>
            </div>
        </>
    );
}

export default Home;
