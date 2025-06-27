import { Container } from "react-bootstrap";
import { Outlet } from "react-router-dom";
import NavHeader from "./NavHeader";

function DefaultLayout() {
  
  return(
    <>
      <NavHeader />
      <Container fluid className="mt-3" style={{ paddingTop: "70px" }}>
        <Outlet />
      </Container>
    </>
  );
}

export default DefaultLayout;