import { Container, Form, Row, Col, FormGroup, Button } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import API from "../API/API.mjs";

function HomeworkDetail(){
    const { id } = useParams();
    
    const [homework, setHomework] = useState({}); 
    const [grade, setGrade] = useState('');


    useEffect(() => {
        const getHomework = async () => {
            const homework = await API.getHomework(id);
            setHomework(homework);
        };
        getHomework();
    }, [id]);

const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Voto: ", grade);
};

if (!homework || !homework.group) {
  return <div>Loading...</div>;
}

return(
    <>
    <h2>Homework details: </h2>
    <Container className="w-50 p-5 d-flex flex-column gap-3 rounded"
                style={{ backgroundColor: 'var(--color-cont-l)' }}>
    {homework.state === "close" ? (
        <>
        <Row>
            <Col sm={10}><strong>Question:</strong></Col>
            <Col>
            <strong>State:</strong>
            <span className="state-dot"
                style={{ backgroundColor: "red" }}>
            </span>
            </Col>
        </Row>
        <Row>
            <Col>{homework.question}</Col>
        </Row>
        <Row>
            <Col><strong>Answer:</strong></Col>
        </Row>
        <Row>
            <Col>{homework.answer}</Col>
        </Row>
        <Row>
            <Col><strong>Group members:</strong></Col>
        </Row>
        <Row>
            <ul className="ms-4">
                {homework.group.map((stud) => (
                    <li>{stud.surname} {stud.name}</li>
                ))}
            </ul>
        </Row>
        <hr className="dashed"/>
        <Row className="justify-content-center my-3">
            <Col xs="auto">
                <h5>Score:</h5>
            </Col>
            <Col xs="auto">
                {homework.score === 30 ? (
                    <span className="badge bg-warning text-dark fs-4 px-4 py-2">
                        {homework.score} / 30
                        <i className="bi bi-trophy-fill ms-3"></i>
                    </span>
                ) : homework.score > 18 ? (
                    <span className="badge bg-success fs-4 px-4 py-2">
                        {homework.score} / 30
                    </span>
                ) : (
                    <span className="badge bg-danger fs-4 px-4 py-2">
                        {homework.score} / 30
                    </span>
                )}
            </Col>
        </Row>
        </>
    ) : (
        <Form onSubmit={handleSubmit}>
            <Row>
                <Col sm={10} className="mb-3"><strong>Question:</strong></Col>
                <Col>
                    <strong>State:</strong>
                    <span className="state-dot"
                    style={{ backgroundColor: "green" }}>
                </span>
                </Col>
            </Row>
            <Row>
                <Col className="mb-3">{homework.question}</Col>
            </Row>
            <Row>
                <Col className="mb-3"><strong>Answer:</strong></Col>
            </Row>
            <Row>
                <Col className="mb-3">{homework.answer
                ? homework.answer
                : <span className="text-danger">Not provided</span>}
                </Col>
            </Row>
            <Row>
                <Col className="mb-3"><strong>Group members:</strong></Col>
            </Row>
            <Row>
                <ul className="ms-4">
                    {homework.group.map((stud) => (
                        <li>{stud.surname} {stud.name}</li>
                    ))}
                </ul>
            </Row>
            <hr className="dashed"/>
            <FormGroup className="mb-3">
                    <Form.Label><strong>Score:</strong></Form.Label>
                    <Row className="align-items-center">
                        <Col xs={8}>
                            <Form.Control 
                                type="number" 
                                placeholder="Enter a grade" 
                                min="0" 
                                max="30" 
                                required
                                disabled={!homework.answer}
                                title={!homework.answer ? "Cannot grade: waiting for student answer" : ""}
                                value={grade}
                                onChange={(e) => setGrade(e.target.value)}
                            />
                        </Col>
                        <Col xs={4}>
                            <Button 
                                type="submit" 
                                style={{ backgroundColor: 'var(--color-use)', color: 'black' }}
                                disabled={!homework.answer}
                                title={!homework.answer ? "Cannot grade: waiting for student answer" : "Click to submit grade"}
                                className="w-100"
                            >
                                {homework.answer ? "Grade" : "Waiting for answer"}
                            </Button>
                        </Col>
                    </Row>
                </FormGroup> 
        </Form>
    )}
    </Container>
    </>
);
}

export default HomeworkDetail;