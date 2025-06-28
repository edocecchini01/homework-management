import HomeworkCard from './HomeworkCard';
import { Container, Row, Col } from 'react-bootstrap';
import { useSearchParams } from "react-router-dom";

function HomeworkList() {
    const [searchParams] = useSearchParams();
    const filter = searchParams.get("filter");
    
    const homeworks = [
        { id: 1, question: 'What is React?', answer: 'A JavaScript library for building user interfaces.', state: 'open', score: null },
        { id: 2, question: 'Explain the use of hooks in React.', answer: 'Hooks are functions that let you use state and other React features without writing a class.', state: 'close', score: 8 },
        { id: 3, question: 'What is the purpose of Redux?', answer: 'Redux is a predictable state container for JavaScript apps.', state: 'open', score: null },
        { id: 4, question: 'Describe the lifecycle methods in React.', answer: '', state: 'close', score: 10 },
    ];

    //se filter è uguale a toGrade faccio una chimata diversa al db

  return (
    <>
    <h2>Homeworks list: </h2>
    <Container className="mt-5">
      <Row>
        {homeworks.map((hw) => (
          <Col md={4} key={hw.id} className="mb-4">
            <HomeworkCard
              id={hw.id}
              question={hw.question}
              answer={hw.answer}
              state={hw.state}
              score={hw.score}
            />
          </Col>
        ))}
      </Row>
    </Container>
    </>
  );
}

export default HomeworkList;