import { useState, useEffect } from "react";
import { Button, Card, Alert, Col, Row, Container } from "react-bootstrap";
import type { Welcome } from "../types";

const url = "https://api.spaceflightnewsapi.net/v4/articles/";

const SpaceRockets = function () {
  const [error, setError] = useState(false);
  const [rocket, setRocket] = useState<null | Welcome>(null);

  const getRockets = () => {
    fetch(url)
      .then((res) => {
        if (res.ok) {
          return res.json();
        } else {
          throw new Error();
        }
      })
      .then((data: Welcome) => {
        console.log(data, "dati recuperati");
        setRocket(data);
      })
      .catch((err) => {
        console.log("Errore nel recupero dati", err);
        setError(true);
      });
  };

  useEffect(() => {
    getRockets();
  }, []);

  return (
    <Container className="mt-4">
      {error && <Alert variant="danger">Errore nel recupero dati</Alert>}

      {!error && rocket && (
        <>
          <h3 className="mb-4">Notizie Spaziali</h3>
          <Row>
            {rocket.results.map((item) => (
              <Col key={item.id} xs={12} md={6} lg={4} className="mb-4">
                <Card>
                  <Card.Img src={item.image_url} style={{ height: "200px", objectFit: "cover" }} />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{item.title}</Card.Title>
                    <Card.Text>{item.summary}</Card.Text>
                    <Button variant="primary" href={item.url}>
                      Leggi di più
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </Container>
  );
};

export default SpaceRockets;
