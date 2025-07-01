import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import API from '../API/API.mjs';

function NewHomeworkForm() {
    const [students, setStudents] = useState([]);
    const [question, setQuestion] = useState('');
    const [selectedStudents, setSelectedStudents] = useState([]);

    const [alert, setAlert] = useState({ show: false, type: '', message: '' });

    useEffect(() => {
        const getStudents = async () => {
            const students = await API.getStudents();
            setStudents(students);
        };
        getStudents();
    }, []);

    const showAlert = (type, message) => {
        setAlert({ show: true, type, message });
    };

    const handleCloseAlert = () => {
        setAlert({ show: false, type: '', message: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (selectedStudents.length < 2 || selectedStudents.length > 6) {
            showAlert('danger', 'Select between 2 and 6 students!');
            return;
        }

        try {
            await API.createHomework(question, selectedStudents);
            showAlert('success', 'Homework created successfully!');
            
            setQuestion('');
            setSelectedStudents([]);
            
        } catch (err) {
            showAlert('danger', `${err.error || err}`);
        }
    };

    if (!students) {
        return <div>Loading...</div>;
    }
    
    return (
        <>
            <h3 className='ms-4'>Create a new homework: </h3>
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
            <div className="main-wrapper">
            <Container className="w-50 p-5 d-flex flex-column gap-3 rounded"
            style={{ backgroundColor: 'var(--color-cont-l)' }}>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formHomeworkQuestion">
                    <Form.Label><strong>Question:</strong></Form.Label>
                    <Form.Control 
                    as="textarea" 
                    rows={3} 
                    placeholder="Enter the homework question" 
                    required 
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formHomeworkStudents">
                    <Form.Label><strong>Select students in the group:</strong></Form.Label>
                    <br />
                    <Form.Text className="text-muted mb-2">
                        Remember, a group must have a minimum of 2 students and a maximum of 6
                    </Form.Text>
                    <StudentsPool
                            students={students}
                            selectedStudents={selectedStudents}
                            setSelectedStudents={setSelectedStudents}
                    />
                </Form.Group>
                <Button type="submit" style={{ backgroundColor: 'var(--color-use)', color: 'black' }}>
                    Submit
                </Button>
            </Form>
            </Container>
            </div>
        </>
    );
}

function StudentsPool({ students, selectedStudents, setSelectedStudents }) {
    return (
        <div style={{ maxHeight: '200px', overflowY: 'auto', border: '2px solid var(--color-use)', borderRadius: '8px', padding: '8px' }}>
            {students.map(student => (
                <Form.Check
                    key={student.id}
                    type="checkbox"
                    label={`${student.surname} ${student.name}`}
                    value={student.id}
                    checked={selectedStudents.includes(student.id)}
                    onChange={(e) => {
                        const id = parseInt(e.target.value);
                        setSelectedStudents(prev =>
                            e.target.checked
                                ? [...prev, id]
                                : prev.filter(sid => sid !== id)
                        );
                    }}
                />
            ))}
        </div>
    );
}

export default NewHomeworkForm;