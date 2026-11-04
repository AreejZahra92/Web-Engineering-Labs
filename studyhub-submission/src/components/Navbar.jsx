
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

function SiteNavbar() {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3">
      <Container>
        <Navbar.Brand href="#">
          <strong>StudyHub</strong>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="studyhub-navbar" />

        <Navbar.Collapse id="studyhub-navbar">
          <Nav className="ms-auto align-items-lg-center gap-lg-3">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#features">Features</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>

            <Button variant="primary" href="#features">
              Explore Resources
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default SiteNavbar;
