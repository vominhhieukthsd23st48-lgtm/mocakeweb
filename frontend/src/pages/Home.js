import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { cakeAPI, categoryAPI, themeAPI } from '../services/api';
import Banner from '../components/layout/Banner';
import AdvertisementCarousel from '../components/layout/AdvertisementCarousel';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [themes, setThemes] = useState([]);
  const [featuredCakes, setFeaturedCakes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'Home.js:16', message: 'fetchData entry', data: {}, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '5' }) }).catch(() => { });
      // #endregion
      try {
        const [categoriesRes, themesRes, cakesRes] = await Promise.all([
          categoryAPI.getAll(),
          themeAPI.getAll(),
          cakeAPI.getAll()
        ]);

        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'Home.js:23', message: 'API calls completed', data: { cakesResStatus: cakesRes?.status, cakesDataType: typeof cakesRes?.data, cakesIsArray: Array.isArray(cakesRes?.data), cakesLength: Array.isArray(cakesRes?.data) ? cakesRes.data.length : null }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '3' }) }).catch(() => { });
        // #endregion

        setCategories(categoriesRes.data);
        setThemes(themesRes.data);
        // Hiển thị tất cả bánh, không giới hạn
        setFeaturedCakes(cakesRes.data || []);
      } catch (error) {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'Home.js:28', message: 'fetchData error caught', data: { errorMessage: error.message, errorStatus: error.response?.status, errorData: error.response?.data }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '6' }) }).catch(() => { });
        // #endregion
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <div className="home-page">
      <Banner />
      <Container className="px-0" style={{ marginTop: 0 }}>
        <AdvertisementCarousel />
      </Container>
      <Container style={{ marginTop: 0 }}> {/* Removed my-5 */}
        {/* Hiển thị hình ảnh bánh - đầy đủ thông tin */}
        <Row className="mb-5 mt-2"> {/* Reduced margin top from mt-4 to mt-2 or remove it. Let's start with mt-2 to have a tiny breathing room but much closer, or maybe mt-1 */}
          <Col>
            <h2 className="section-title">Sản phẩm</h2>
            {featuredCakes.length === 0 ? (
              <p className="text-center text-muted">Chưa có sản phẩm nào</p>
            ) : (
              <Row>
                {featuredCakes.map((cake) => (
                  <Col md={4} key={cake.id} className="mb-4">
                    <Card className="cake-card">
                      {cake.imageUrl && (
                        <Card.Img variant="top" src={cake.imageUrl} alt={cake.name} className="cake-image" />
                      )}
                      <Card.Body>
                        <Card.Title className="mb-2">{cake.name}</Card.Title>
                        <Card.Text className="mb-2">
                          <strong>Mô tả:</strong> {cake.description || 'Chưa có mô tả'}
                        </Card.Text>
                        <Card.Text className="text-primary fw-bold mb-3" style={{ fontSize: '1.2rem' }}>
                          <strong>Giá:</strong> {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(cake.price)}
                        </Card.Text>
                        {cake.category && (
                          <Card.Text className="text-muted mb-2">
                            <small>Danh mục: {cake.category.name}</small>
                          </Card.Text>
                        )}
                        <Button as={Link} to={`/cakes/${cake.id}`} variant="primary" className="w-100">
                          Xem chi tiết
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>

        <Row className="mb-5">
          <Col>
            <h2 className="section-title">Danh mục bánh</h2>
            <Row>
              {categories.map((category) => (
                <Col md={4} key={category.id} className="mb-3">
                  <Card className="category-card">
                    <Card.Body>
                      <Card.Title className="category-title">{category.name}</Card.Title>
                      <Card.Text>{category.description}</Card.Text>
                      <Button as={Link} to={`/cakes?categoryId=${category.id}`} variant="primary">
                        Xem bánh
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>

        <Row>
          <Col>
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
                      <Button as={Link} to={`/cakes?themeId=${theme.id}`} variant="outline-primary" className="mt-2">
                        Xem theo chủ đề
                      </Button>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;


