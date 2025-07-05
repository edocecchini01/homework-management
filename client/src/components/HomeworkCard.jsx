import { Card, Button } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';

function HomeworkCard({ id, question, answer, state, score }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentFilter = searchParams.get("filter");

  const handleCardClick = () => {
    navigate(`./${id}`, { 
      state: { from: currentFilter } 
    });
  };

  return (
    <Card
      className="mb-3 homework-card"
      style={{ cursor: 'pointer', 
        border: '2px solid var(--color-cont)',
        borderRadius: '8px'}}
      onClick={handleCardClick}
    >
      <Card.Header className="d-flex justify-content-between align-items-center">
        <span className={`badge ${state === 'open' ? 'bg-success' : 'bg-danger'}`}>
          {state === 'open' ? 'Open' : 'Close'}
        </span>
      </Card.Header>
      <Card.Body>
        <Card.Title>Question</Card.Title>
        {question && question.length > 150 ? (
          <Card.Text>{question.substring(0, 150)}...</Card.Text>
        ) : (
          <Card.Text>{question}</Card.Text>
        )}
        <Card.Title>Answer</Card.Title>
        {answer && answer.length > 150 ? (
          <Card.Text>{answer.substring(0, 150)}...</Card.Text>
        ) : (
          <Card.Text className={!answer ? "text-danger" : ""}>
            {answer || 'Not provided'}
          </Card.Text>
        )}
      </Card.Body>
      <Card.Footer className="text-muted">
        <span className="text-muted"><strong>Score:</strong> {score !== null ? score + ' / 30' : 'Not graded yet'}</span>
      </Card.Footer>
    </Card>
  );
}

export default HomeworkCard;