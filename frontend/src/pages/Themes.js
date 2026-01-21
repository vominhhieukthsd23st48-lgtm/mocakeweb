import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { themeAPI } from '../services/api';
import './Home.css';

const Themes = () => {
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThemes = async () => {
      try {
        const response = await themeAPI.getAll();
        setThemes(response.data);
      } catch (error) {
        console.error('Error fetching themes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchThemes();
  }, []);

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <Container className="my-5">
      <h2 className="section-title">Chủ đề</h2>
      <Row>
        {themes.map((theme) => (
          <Col md={4} key={theme.id} className="mb-3">
            <Card className="theme-card">
              {theme.imageUrl && (
                <Card.Img variant="top" src={theme.imageUrl} alt={theme.name} style={{ height: '200px', objectFit: 'cover' }} />
              )}
              <Card.Body>
                <Card.Title className="category-title">{theme.name}</Card.Title>
                <Card.Text>{theme.description}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Themes;


