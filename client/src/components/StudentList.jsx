import { Container, Row, Col, Form, Card } from 'react-bootstrap';

function StudentList(){

    const students = [
        { id: 1, name: "Edoardo", surname: "Cecchini", email: "s339169@studenti.polito.it", openHomeworks: 5, closeHomeworks: 20, averageScore: 27.5 },
        { id: 2, name: "Mario", surname: "Rossi", email: "s221169@studenti.polito.it", openHomeworks: 3, closeHomeworks: 15, averageScore: 30 },
    ]
  
    return(
        <>
            <h2>Class:</h2>
            <Container>
                <Row className="mb-4" style={{ backgroundColor: 'var(--color-cont-l)'}}>
                    <Col><strong>Filters:</strong></Col>
                    <Col>
                        <Form.Check 
                            inline 
                            label="Alphabetically" 
                            name="filter" 
                            type="radio" 
                            id="filter-alp" 
                            defaultChecked
                        />
                        <Form.Check 
                            inline 
                            label="Total homeworks" 
                            name="filter" 
                            type="radio" 
                            id="filter-total-h" 
                        />
                        <Form.Check 
                            inline 
                            label="Average score" 
                            name="filter" 
                            type="radio" 
                            id="filter-avg" 
                        />
                        <button style={{ border: 'none', background: 'transparent', marginLeft: '10px' }}>
                            <i className="bi bi-sort-up" style={{ fontSize: '1.2rem' }}></i>
                        </button>
                    </Col>
                </Row>
                {students.map((student => 
                    <Row>
                        <StudentItem student={student}/>
                    </Row>
                ))}
            </Container>
        </>
    );
}

function StudentItem({student}){
    return(
        <Card className="custom-card">
            <Row>
                <Col className="d-flex align-items-center">
                    <span className="card-avatar">
                    {student.name[0]}{student.surname[0]}
                    </span>
                </Col>
                <Col>
                    <h6 style={{fontWeight: 'bold', color: '#333', fontSize: '1em' }}>
                        {student.name} {student.surname}
                    </h6>
                    <p style={{color: '#666', fontSize: '0.875em' }}>
                        {student.email}
                    </p>
                </Col>
                <Col>
                <div style={{ textAlign: 'center' }}>
                    <div className="card-badge-custom">
                        {student.openHomeworks}
                    </div>
                    <div style={{ fontSize: '1em', color: '#666', marginTop: '4px' }}>
                        Open
                    </div>
                </div>
                </Col>
                <Col>
                <div style={{ textAlign: 'center' }}>
                    <div className="card-badge-custom">
                        {student.closeHomeworks}
                    </div>
                    <div style={{ fontSize: '1em', color: '#666', marginTop: '4px' }}>
                        Closed
                    </div>
                </div>
                </Col>
                <Col>
                    <div style={{ textAlign: 'center' }}>
                        <div className="card-badge-avg">
                            {student.averageScore}
                        </div>
                        <div style={{ fontSize: '1em', color: '#666', marginTop: '4px' }}>
                            Avg. score
                        </div>
                    </div>
                </Col>
            </Row>
        </Card>
    );
}

export default StudentList;