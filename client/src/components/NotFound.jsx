import notFoundGif from '../assets/not-found.gif';

function NotFound() {
  return(
    <>
        <p className="jersey-font-small ms-4 mt-4">Nothing to see here... This is not the route you are looking for!</p>
        <img src={notFoundGif} alt="Not Found" className="ms-4 mt-4"/>
    </>
  );
}

export default NotFound;