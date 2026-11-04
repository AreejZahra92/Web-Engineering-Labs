
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";

function Footer() {
  return (
    <footer className="studyhub-footer" id="about">
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={6}>
            <h4 className="footer-brand">StudyHub</h4>
            <p className="footer-text">
              Learn smarter, one step at a time.
            </p>
          </Col>

          <Col md={6}>
            <Nav className="justify-content-md-end gap-3">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <p className="copyright-text">
          © {new Date().getFullYear()} StudyHub. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
