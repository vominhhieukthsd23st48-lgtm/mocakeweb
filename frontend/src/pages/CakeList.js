import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Form, InputGroup, Button } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { cakeAPI, categoryAPI, themeAPI } from '../services/api';
import './Home.css';

const CakeList = () => {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [themes, setThemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const categoryId = searchParams.get('categoryId');
    const themeId = searchParams.get('themeId');

    if (categoryId) {
      setSelectedCategory(parseInt(categoryId));
      setSelectedTheme(null);
    } else if (themeId) {
      setSelectedTheme(parseInt(themeId));
      setSelectedCategory(null);
    } else {
      setSelectedCategory(null);
      setSelectedTheme(null);
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchData = async () => {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'CakeList.js:23', message: 'fetchData entry', data: { selectedCategory: selectedCategory, selectedTheme: selectedTheme, searchKeyword: searchKeyword }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '5' }) }).catch(() => { });
      // #endregion
      try {
        setLoading(true);
        const params = {};
        if (selectedCategory) {
          params.categoryId = selectedCategory;
        }
        if (selectedTheme) {
          params.themeId = selectedTheme;
        }
        if (searchKeyword && searchKeyword.trim()) {
          params.keyword = searchKeyword.trim();
        }

        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'CakeList.js:33', message: 'Before API calls', data: { params: params, paramsLength: Object.keys(params).length }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '2' }) }).catch(() => { });
        // #endregion

        const [categoriesRes, themesRes, cakesRes] = await Promise.all([
          categoryAPI.getAll(),
          themeAPI.getAll(),
          Object.keys(params).length > 0 ? cakeAPI.getAll(params) : cakeAPI.getAll()
        ]);

        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'CakeList.js:38', message: 'API calls completed', data: { cakesResStatus: cakesRes?.status, cakesDataType: typeof cakesRes?.data, cakesIsArray: Array.isArray(cakesRes?.data), cakesLength: Array.isArray(cakesRes?.data) ? cakesRes.data.length : null }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '3' }) }).catch(() => { });
        // #endregion

        setCategories(categoriesRes.data);
        setThemes(themesRes.data);
        setCakes(cakesRes.data || []);
      } catch (error) {
        // #region agent log
        fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ location: 'CakeList.js:41', message: 'fetchData error caught', data: { errorMessage: error.message, errorStatus: error.response?.status, errorData: error.response?.data }, timestamp: Date.now(), sessionId: 'debug-session', runId: 'run1', hypothesisId: '6' }) }).catch(() => { });
        // #endregion
        console.error('Error fetching data:', error);
        setCakes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [selectedCategory, selectedTheme, searchKeyword]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId) {
      setSearchParams({ categoryId });
    } else {
      setSearchParams({});
    }
  };

  const handleThemeChange = (themeId) => {
    setSelectedTheme(themeId);
    if (themeId) {
      setSearchParams({ themeId });
    } else {
      setSearchParams({});
    }
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={3}>
          <h4>Lọc theo danh mục</h4>
          <Form>
            <Form.Check
              type="radio"
              label="Tất cả"
              name="category"
              checked={selectedCategory === null}
              onChange={() => handleCategoryChange(null)}
            />
            {categories.map((category) => (
              <Form.Check
                key={category.id}
                type="radio"
                label={category.name}
                name="category"
                checked={selectedCategory === category.id}
                onChange={() => handleCategoryChange(category.id)}
              />
            ))}
          </Form>

          <h4 className="mt-4">Lọc theo chủ đề</h4>
          <Form>
            <Form.Check
              type="radio"
              label="Tất cả"
              name="theme"
              checked={selectedTheme === null}
              onChange={() => handleThemeChange(null)}
            />
            {themes.map((theme) => (
              <Form.Check
                key={theme.id}
                type="radio"
                label={theme.name}
                name="theme"
                checked={selectedTheme === theme.id}
                onChange={() => handleThemeChange(theme.id)}
              />
            ))}
          </Form>
        </Col>
        <Col md={9}>
          <h2 className="section-title">Danh mục bánh {selectedTheme ? '(Theo chủ đề)' : ''}</h2>
          <Form onSubmit={handleSearch} className="mb-4">
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Tìm kiếm bánh..."
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
              <Button variant="primary" type="submit">
                Tìm kiếm
              </Button>
            </InputGroup>
          </Form>

          {cakes.length === 0 ? (
            <p>Không tìm thấy bánh nào.</p>
          ) : (
            <Row>
              {cakes.map((cake) => (
                <Col md={4} key={cake.id} className="mb-4">
                  <Card>
                    {cake.imageUrl && (
                      <Card.Img variant="top" src={cake.imageUrl} alt={cake.name} style={{ height: '200px', objectFit: 'cover' }} />
                    )}
                    <Card.Body>
                      <Card.Title>{cake.name}</Card.Title>
                      <Card.Text>{cake.description?.substring(0, 100)}...</Card.Text>
                      <Card.Text className="text-primary fw-bold">
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(cake.price)}
                      </Card.Text>
                      <Button as={Link} to={`/cakes/${cake.id}`} variant="primary">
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
    </Container>
  );
};

export default CakeList;


