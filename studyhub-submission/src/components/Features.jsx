
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

function Features() {
  const features = [
    {
      icon: "📚",
      title: "Study Resources",
      description:
        "Find helpful notes and learning materials for your subjects.",
    },
    {
      icon: "🎯",
      title: "Learning Goals",
      description:
        "Set clear learning goals and stay focused on your progress.",
    },
    {
      icon: "⏰",
      title: "Time Management",
      description:
        "Organize your study time and build productive habits.",
    },
  ];

  return (
    <section id="features" className="features-section">
      <Container>
        <div className="text-center mb-5">
          <h2 className="features-title">Everything You Need to Learn</h2>
          <p className="features-subtitle">
            Simple tools to make your learning journey easier.
          </p>
        </div>

        <Row className="g-4">
          {features.map((feature) => (
            <Col md={4} key={feature.title}>
              <Card className="feature-card h-100">
                <Card.Body className="p-4">
                  <div className="feature-icon">{feature.icon}</div>
                  <Card.Title>{feature.title}</Card.Title>
                  <Card.Text>
                    {feature.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Features;
