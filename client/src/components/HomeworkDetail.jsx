import { Container, Form, Row, Col } from "react-bootstrap";
import { useParams } from "react-router-dom";

function HomeworkDetail(){
    const { id } = useParams();
    
    const fakeStudents = [{
        name: "Edoardo",
        surname: "Cecchini"
    },
    {
        name: "Mario",
        surname: "Rossi"
    }
]

const fakeHomework = {
    id: id,
    question: "quanto fa 4+4",
    answer: "Fa 8!",
    state: "close",
    score: 30.0,
    group: fakeStudents
}

return(
    <>
    <h2>Homework details: </h2>
    <Container className="w-50 p-5 d-flex flex-column gap-3 rounded"
                style={{ backgroundColor: 'var(--color-cont-l)' }}>
    {fakeHomework.state === "close" ? (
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
            <Col>{fakeHomework.question}</Col>
        </Row>
        <Row>
            <Col><strong>Answer:</strong></Col>
        </Row>
        <Row>
            <Col>{fakeHomework.answer}</Col>
        </Row>
        <Row>
            <Col><strong>Group members:</strong></Col>
        </Row>
        <Row>
            <ul className="ms-4">
                {fakeHomework.group.map((stud) => (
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
                {fakeHomework.score === 30 ? (
                    <span className="badge bg-warning text-dark fs-4 px-4 py-2">
                        {fakeHomework.score} / 30
                        <i className="bi bi-trophy-fill ms-3"></i>
                    </span>
                ) : fakeHomework.score > 18 ? (
                    <span className="badge bg-success fs-4 px-4 py-2">
                        {fakeHomework.score} / 30
                    </span>
                ) : (
                    <span className="badge bg-danger fs-4 px-4 py-2">
                        {fakeHomework.score} / 30
                    </span>
                )}
            </Col>
        </Row>
        </>
    ) : (
        <Form>
        </Form>
    )}
    </Container>
    </>
);
}

export default HomeworkDetail;