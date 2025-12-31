



import { Card, Col, Container, Nav, Navbar, Row } from 'react-bootstrap';
import './App.css';




function App() {
  return (
  <>
    <div className="App">
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">My React App</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#features">Features</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container className="mt-4">
        <h1 className="text-center mb-4">Welcome to React Bootstrap</h1>

        <Row>
          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card One</Card.Title>
                <Card.Text>
                  This is the first card using React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Two</Card.Title>
                <Card.Text>
                  This is the second card using React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Three</Card.Title>
                <Card.Text>
                  This is the third card using React Bootstrap.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  </>
);

}

  

export default App;
