import { Container, Form, Row, Col, FormGroup, Button, Alert } from "react-bootstrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import { useAuth } from "../contexts/AuthContext";
import { ConfirmModal } from "./Utils";
import API from "../API/API.mjs";

function HomeworkDetail(){
    const {user} = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    
    const [homework, setHomework] = useState(null); 
    const [grade, setGrade] = useState('');
    const [answer, setAnswer] = useState('');
    const [editable, setEditable] = useState(true);
    const [loading, setLoading] = useState(true);


    const [alert, setAlert] = useState({ show: false, type: '', message: '' });
    const [showGradeModal, setShowGradeModal] = useState(false);

    useEffect(() => {
        const getHomework = async () => {
            try {
                setLoading(true);
                const homework = await API.getHomework(id);
                console.log(homework);
                setHomework(homework);
            
                if (user && user.role === "student" && homework.answer) {
                    setAnswer(homework.answer);
                    setEditable(false);
                }
            } catch (err) {
                showAlert('danger', err.message);
            } finally {
                setLoading(false);
            }
        };
        getHomework();
    }, [id]);

    const showAlert = (type, message) => {
        setAlert({ show: true, type, message });
    };

    const handleCloseAlert = () => {
        setAlert({ show: false, type: '', message: '' });
    };

    const handleBackToList = () => {
        const previousFilter = location.state?.from;
        
        if (previousFilter === 'ready') {
            navigate('/homeworks?filter=ready');
        } else if (previousFilter === 'close') {
            navigate('/homeworks?filter=close');
        } else {
            navigate('/homeworks');
        }
    };

    const handleEditable = () => {
        setEditable(true);
    };

    const handleSubmit = async (e) => {
            e.preventDefault();
            
            if(user.role === "teacher"){
                setShowGradeModal(true);
            }

            if(user.role === "student"){
                if(answer === homework.answer){
                    showAlert('warning', 'Change the answer to modify it!');
                    return;
                }

                try {
                    await API.answerHomework(id,answer);
                    showAlert('success', 'Homework response provided successfully!');
                
                    setHomework(prevHomework => ({
                        ...prevHomework,
                        answer: answer
                    }));
                
                } catch (err) {
                    showAlert('danger', err.message);
                }
            }
    };

    const confirmGrade = async () => {
        try {
            await API.gradeHomework(id,grade);
            showAlert('success', 'Homework graded successfully!');
                
            setHomework(prevHomework => ({
                ...prevHomework,
                state: "close",
                score: grade
            }));
                
        } catch (err) {
            showAlert('danger', err.message);
        }
        setShowGradeModal(false);
    };

if (loading) {
    return <div>Loading...</div>;
}

if (!homework) {
    return (
        <div className="text-center mt-5">
            {alert.show && (
                <Alert 
                    variant={alert.type} 
                    dismissible 
                    onClose={handleCloseAlert}
                    className="my-3"
                >
                    {alert.message}
                </Alert>
            )}
            <Button onClick={handleBackToList} className="btn-outline-custom">
                <i className="bi bi-arrow-left"></i> Back to List
            </Button>
        </div>
    );
}

return(
    <>
    <ConfirmModal
        show={showGradeModal}
        onHide={() => setShowGradeModal(false)}
        onConfirm={confirmGrade}
        title="Confirm score"
        message={`Are you sure you want to assign ${grade}/30 to this homework?`}
        confirmText="Grade"
        variant="success"
    />
    <h3 className='ms-4'>Homework details: </h3>
    {alert.show && (
        <Alert 
            variant={alert.type} 
            dismissible 
            onClose={handleCloseAlert}
            className="my-3"
        >
            {alert.message}
        </Alert>
    )}
    <div className="d-flex justify-content-center mb-3">
        <Button
            onClick={handleBackToList}
            className="btn-outline-custom d-flex align-items-center gap-2"
        >
            <i className="bi bi-arrow-left"></i>
            Back to List
        </Button>
    </div>
    <div className="main-wrapper">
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
                    <li key={stud.id}>{stud.surname} {stud.name}</li>
                ))}
            </ul>
        </Row>
        <hr className="dashed"/>
        {user.role === "student" && (
            <Row>
                <Col>
                    <i className="bi bi-person-workspace"></i> <strong>Teacher:</strong> {homework.teacherSurname} {homework.teacherName}
                </Col>
            </Row>
        )}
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
            {user.role === "teacher" ? (
            <>
                <Row>
                    <Col className="mb-3"><strong>Answer:</strong></Col>
                </Row>
                <Row>
                    <Col className="mb-3">{homework.answer
                    ? homework.answer
                    : <span className="text-danger">Not provided</span>}
                    </Col>
                </Row>
            </>
            ) : (
            !editable ? (
            <>
                <Form.Group className="mb-3" controlId="formHomeworkQuestion">
                    <Form.Label className="mb-3"><strong>Answer:</strong></Form.Label>
                        <Form.Control 
                            as="textarea" 
                            rows={3} 
                            placeholder="Enter the new answer to the question" 
                            disabled 
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                        />
                </Form.Group>
                <div type="button" onClick={handleEditable} 
                    className="mb-3 modify-button">
                    <><i className="bi bi-pencil-square"></i> Modify answer</>
                </div>
            </>
            ) : (
            <>
                <Form.Group className="mb-3" controlId="formHomeworkQuestion">
                    <Form.Label className="mb-3"><strong>Answer:</strong></Form.Label>
                        <Form.Control 
                            as="textarea" 
                            rows={3} 
                            placeholder="Enter the answer to the question" 
                            required 
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                        />
                </Form.Group>
                <Button type="submit" 
                    style={{ backgroundColor: 'var(--color-use)', color: 'black' }} className="mb-3">
                    <><i className="bi bi-check2-square"></i> Answer</>
                </Button>
            </> 
            )
            )}
            <Row>
                <Col className="mb-3"><strong>Group members:</strong></Col>
            </Row>
            <Row>
                <ul className="ms-4">
                    {homework.group.map((stud) => (
                        <li key={stud.id}>{stud.surname} {stud.name}</li>
                    ))}
                </ul>
            </Row>
            <hr className="dashed"/>
            {user.role === "student" && (
            <Row>
                <Col className="mt-2">
                    <i className="bi bi-person-workspace"></i> <strong>Teacher:</strong> {homework.teacherSurname} {homework.teacherName}
                </Col>
            </Row>
            )}
            {user.role === "teacher" ? (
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
            ) : (
                <h3 className="text-center mt-4">Not evaluated yet</h3>
            )}
        </Form>
    )}
    </Container>
    </div>
    </>
);
}

export default HomeworkDetail;