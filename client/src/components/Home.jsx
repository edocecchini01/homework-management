import { Button, Container, ListGroup } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();
  
    const handleNewHomework = () => {
        navigate('/new-homework');
    };

    return (
        <>
            <h2>Welcome back, utente</h2>
            <Container className="w-50 p-5 d-flex flex-column gap-3 rounded"
                style={{ backgroundColor: 'var(--color-cont)' }}>
                <h5 className="text-center mb-4">Manage homeworks: </h5>
                <Button className="w-50 mx-auto mb-3" onClick={handleNewHomework} 
                style={{ backgroundColor: 'var(--color-use)', color: 'black' }}>
                   <i class="bi bi-plus-square"></i> Create a new homework 
                </Button>
                <Button className="w-50 mx-auto mb-3" style={{ backgroundColor: 'var(--color-background)', color: 'black' }}>
                  <i class="bi bi-pencil-square"></i> Displays homeworks to be evaluated 
                </Button>
                <Button className="w-50 mx-auto mb-3" style={{ backgroundColor: 'var(--color-background)', color: 'black' }}>
                    <i class="bi bi-list-ul"></i> Displays all homeworks 
                </Button>
            </Container>
        </>
    );
}

export default Home;
