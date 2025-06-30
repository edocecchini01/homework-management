import { useState, useEffect } from 'react';
import HomeworkCard from './HomeworkCard';
import { Container, Row, Col } from 'react-bootstrap';
import { useSearchParams } from "react-router-dom";
import API from '../API/API.mjs';
import { useAuth } from '../contexts/AuthContext';

function HomeworkList() {
  const {user} = useAuth();

  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter");
  const [homeworks, setHomeworks] = useState([]);

  useEffect(() => {
  const getHomeworks = async () => {
    let homeworks;
    if(user && user.role === "teacher"){
      if(filter === "ready"){
        homeworks = await API.getReadyHomeworks();
      }else{
        homeworks = await API.getHomeworks();
      }
    } else if(user && user.role === "student") {
      homeworks = await API.getOpenHomeworks(user.id);
    }
    if(homeworks) setHomeworks(homeworks);
    console.log(homeworks);
  };
    getHomeworks();
  }, [user, filter]);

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