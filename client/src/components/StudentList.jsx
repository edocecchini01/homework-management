import { Container, Row, Col, Form, Card } from 'react-bootstrap';
import { useState, useMemo, useEffect } from 'react';
import API from '../API/API.mjs';

function StudentList(){
    const [students, setStudents] = useState([]);

    useEffect(() => {
        const getStudentsStats = async () => {
            const students = await API.getStudentsStats();
            setStudents(students);
        };
        getStudentsStats();
    }, []);

    const [filterType, setFilterType] = useState('alp');
    const [sortOrder, setSortOrder] = useState('asc');

    const sortedStudents = useMemo(() => {
        const sorted = [...students].sort((a, b) => {
            let comparison = 0;

            switch (filterType) {
                case 'alp':
                    comparison = a.surname.localeCompare(b.surname) || a.name.localeCompare(b.name);
                    break;
                
                case 'tot':
                    const totalA = a.openHomeworks + a.closeHomeworks;
                    const totalB = b.openHomeworks + b.closeHomeworks;
                    comparison = totalA - totalB;
                    break;
                
                case 'avg':
                    comparison = a.averageScore - b.averageScore;
                    break;
                
                default:
                    return 0;
            }

            return sortOrder === 'asc' ? comparison : -comparison;
        });

        return sorted;
    }, [students, filterType, sortOrder]);

    const handleFilterChange = (e) => {
        setFilterType(e.target.value);
    };

    const toggleSortOrder = () => {
        setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    };
  
    return(
        <>
            <h3 className='ms-4'>Class:</h3>
            <Container className='mt-4'>
                <Row className="mb-4" style={{ backgroundColor: 'var(--color-cont-l)'}}>
                    <Col><strong>Filters:</strong></Col>
                    <Col>
                        <Form.Check 
                            inline 
                            label="Alphabetically" 
                            name="filter" 
                            type="radio" 
                            id="filter-alp"
                            value="alp"
                            checked={filterType === 'alp'}
                            onChange={handleFilterChange}
                        />
                        <Form.Check 
                            inline 
                            label="Total homeworks" 
                            name="filter" 
                            type="radio" 
                            id="filter-tot"
                            value="tot"
                            checked={filterType === 'tot'}
                            onChange={handleFilterChange}
                        />
                        <Form.Check 
                            inline 
                            label="Average score" 
                            name="filter" 
                            type="radio" 
                            id="filter-avg"
                            value="avg"
                            checked={filterType === 'avg'}
                            onChange={handleFilterChange} 
                        />
                        <button 
                            style={{ border: 'none', background: 'transparent', marginLeft: '10px' }}
                            onClick={toggleSortOrder}
                        >
                            <i className={`bi ${sortOrder === 'asc' ? 'bi-sort-up' : 'bi-sort-down'}`} 
                               style={{ fontSize: '1.2rem' }}>
                            </i>
                        </button>
                    </Col>
                </Row>
                {sortedStudents.map((student) =>
                    <Row key={student.id}>
                        <StudentItem student={student}/>
                    </Row>
                )}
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
                    {student.surname[0]}{student.name[0]}
                    </span>
                </Col>
                <Col>
                    <h6 style={{fontWeight: 'bold', color: '#333', fontSize: '1em' }}>
                        {student.surname} {student.name}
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
                        Open homeworks
                    </div>
                </div>
                </Col>
                <Col>
                <div style={{ textAlign: 'center' }}>
                    <div className="card-badge-custom">
                        {student.closeHomeworks}
                    </div>
                    <div style={{ fontSize: '1em', color: '#666', marginTop: '4px' }}>
                        Closed homeworks
                    </div>
                </div>
                </Col>
                <Col>
                    <div style={{ textAlign: 'center' }}>
                        <div className="card-badge-avg">
                            {parseFloat(student.averageScore.toFixed(2))}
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