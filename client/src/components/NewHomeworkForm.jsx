import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';

function NewHomeworkForm() {
    const [question, setQuestion] = useState('');
    const [selectedStudents, setSelectedStudents] = useState([]);
    
    const students = [
        { id: 1, name: 'Cecchini Edoardo' },
        { id: 2, name: 'Rossi Mario' },
        { id: 3, name: 'Bianchi Luigi' },
        { id: 4, name: 'Verdi Anna' },
        { id: 5, name: 'Neri Paolo' },
        { id: 6, name: 'Cecchini Edoardo' },
        { id: 7, name: 'Rossi Mario' },
        { id: 8, name: 'Bianchi Luigi' },
        { id: 9, name: 'Verdi Anna' },
        { id: 10, name: 'Neri Paolo' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (selectedStudents.length < 2 || selectedStudents.length > 6) {
            alert("Select between 2 and 6 students!");
            return;
        }
        //invia i dati
        console.log('Question:', question);
        console.log('Selected Students:', selectedStudents);
    };
    
    return (
        <>
            <h2>Create a new homework: </h2>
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
                    label={student.name}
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