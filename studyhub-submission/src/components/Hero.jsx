
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function Hero() {
  return (
    <section className="studyhub-hero" id="home">
      <Container>
        <div className="hero-content">
          <span className="hero-label">
            YOUR LEARNING SPACE
          </span>

          <h1>
            Learn smarter.
            <br />
            Achieve more.
          </h1>

          <p>
            Discover helpful study resources, organize your learning,
            and build skills with StudyHub.
          </p>

          <Button
            variant="primary"
            size="lg"
            href="#features"
          >
            Explore Resources
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
