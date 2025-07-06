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
  const [avgScore, setAvgScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {

  const getHomeworks = async () => {
    setIsLoading(true);
    let homeworks;
    if(user && user.role === "teacher"){
      if(filter === "ready"){
        homeworks = await API.getReadyHomeworks();
      }else{
        homeworks = await API.getHomeworks();
        console.log(homeworks);
      }
    } else if(user && user.role === "student") {
        if(filter === "close"){
          const res = await API.getClosedHomeworks(user.id);
          homeworks = res.homeworks;
          const score = res.averageScore;
          setAvgScore(score);
        }else{
          homeworks = await API.getOpenHomeworks(user.id);
        }
    }
    if(homeworks) setHomeworks(homeworks);
    setIsLoading(false);
  };
    getHomeworks();
  }, [user, filter]);

  return (
    <>
    {filter === "close" ? <StudentOverview name={user.name} score={avgScore} /> : <h3 className='ms-4'>Homeworks list: </h3>}
    <Container className="mt-5">
      {isLoading ? (
        <Row>
          <Col>
            <p className="mt-2">Loading homeworks...</p>
          </Col>
        </Row>
      ) : homeworks.length === 0 ? (
        <Row>
          <Col>
            <p className="jersey-font-small text-center mt-4">
              No homeworks found ! <i className="bi bi-emoji-frown-fill"></i>
            </p>
          </Col>
        </Row>
      ) : (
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
      )}
    </Container>
    </>
  );
}

function StudentOverview({ name, score }) {
  return (
    <>
      <h3 className='ms-4'>{name}'s overview:</h3>
      <div className="score-card">
        <p className="score-label">Average score: </p>
        <div className="score-circle">
          <span className="score-number">{parseFloat(score.toFixed(2))}</span>
        </div>
      </div>
      <hr className="dashed" />
      <h5 className="text-center mt-5">All the homeworks:</h5>
    </>
  );
}

export default HomeworkList;