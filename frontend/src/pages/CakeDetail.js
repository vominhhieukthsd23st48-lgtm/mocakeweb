import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { cakeAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CakeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchCake = async () => {
      try {
        const response = await cakeAPI.getById(id);
        setCake(response.data);
      } catch (error) {
        console.error('Error fetching cake:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCake();
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.cakeId === cake.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        cakeId: cake.id,
        cakeName: cake.name,
        cakeImage: cake.imageUrl,
        price: parseFloat(cake.price),
        quantity: quantity
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng!');
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  if (!cake) {
    return <div className="text-center p-5">Không tìm thấy bánh.</div>;
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={6}>
          {cake.imageUrl && (
            <Card.Img variant="top" src={cake.imageUrl} alt={cake.name} style={{ width: '100%' }} />
          )}
        </Col>
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>{cake.name}</Card.Title>
              <Badge bg={cake.status === 'AVAILABLE' ? 'success' : 'secondary'}>
                {cake.status === 'AVAILABLE' ? 'Còn hàng' : 'Hết hàng'}
              </Badge>
              <Card.Text className="mt-3">{cake.description}</Card.Text>
              <Card.Text className="text-primary fw-bold fs-4">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND'
                }).format(cake.price)}
              </Card.Text>
              <div className="mb-3">
                <label>Số lượng: </label>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  style={{ width: '80px', marginLeft: '10px' }}
                />
              </div>
              <Button
                variant="primary"
                onClick={handleAddToCart}
                disabled={cake.status !== 'AVAILABLE'}
              >
                Thêm vào giỏ hàng
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CakeDetail;


