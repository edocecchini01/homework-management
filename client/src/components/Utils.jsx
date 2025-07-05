import { Modal, Button } from 'react-bootstrap';
import notFoundGif from '../assets/not-found.gif';

export function NotAuthorized() {
  return(
    <p className="jersey-font-small ms-4 mt-4">Not authorized!</p>
  );
}

export function NotFound() {
  return(
    <>
        <p className="jersey-font-small ms-4 mt-4">Nothing to see here... This is not the route you are looking for!</p>
        <img src={notFoundGif} alt="Not Found" className="ms-4 mt-4"/>
    </>
  );
}

export function ConfirmModal({ 
  show, 
  onHide, 
  onConfirm, 
  title = "Confirm", 
  message = "Are you sure you want to continue?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger"
}) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{message}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          {cancelText}
        </Button>
        <Button variant={variant} onClick={onConfirm}>
          {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}