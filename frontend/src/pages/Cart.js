import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Form, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [orderForm, setOrderForm] = useState({
    deliveryAddress: '',
    phoneNumber: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  }, []);

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = [...cart];
    updatedCart[index].quantity = newQuantity;
    updatedCart[index].subtotal = updatedCart[index].price * newQuantity;
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const orderData = {
        items: cart.map(item => ({
          cakeId: item.cakeId,
          cakeName: item.cakeName,
          cakeImage: item.cakeImage,
          price: item.price,
          quantity: item.quantity
        })),
        totalAmount: calculateTotal(),
        ...orderForm
      };

      await orderAPI.create(orderData);
      localStorage.removeItem('cart');
      setMessage({ type: 'success', text: 'Đặt hàng thành công!' });
      setTimeout(() => {
        navigate('/orders');
      }, 2000);
    } catch (error) {
      setMessage({ type: 'danger', text: 'Đặt hàng thất bại. Vui lòng thử lại.' });
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <Container className="my-5">
        <Card>
          <Card.Body className="text-center">
            <h3>Giỏ hàng trống</h3>
            <Button variant="primary" onClick={() => navigate('/cakes')}>
              Tiếp tục mua sắm
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={8}>
          <h2>Giỏ hàng</h2>
          <Table responsive>
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, index) => (
                <tr key={index}>
                  <td>
                    <div className="d-flex align-items-center">
                      {item.cakeImage && (
                        <img
                          src={item.cakeImage}
                          alt={item.cakeName}
                          style={{ width: '50px', height: '50px', objectFit: 'cover', marginRight: '10px' }}
                        />
                      )}
                      {item.cakeName}
                    </div>
                  </td>
                  <td>
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(item.price)}
                  </td>
                  <td>
                    <Form.Control
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(index, parseInt(e.target.value) || 1)}
                      style={{ width: '80px' }}
                    />
                  </td>
                  <td>
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(item.price * item.quantity)}
                  </td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => removeItem(index)}>
                      Xóa
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Thông tin đặt hàng</Card.Title>
              {message.text && (
                <Alert variant={message.type}>{message.text}</Alert>
              )}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Địa chỉ giao hàng</Form.Label>
                  <Form.Control
                    type="text"
                    value={orderForm.deliveryAddress}
                    onChange={(e) => setOrderForm({ ...orderForm, deliveryAddress: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Số điện thoại</Form.Label>
                  <Form.Control
                    type="text"
                    value={orderForm.phoneNumber}
                    onChange={(e) => setOrderForm({ ...orderForm, phoneNumber: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Ghi chú</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                  />
                </Form.Group>
                <div className="mb-3">
                  <strong>Tổng tiền: </strong>
                  <span className="text-primary fs-4">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(calculateTotal())}
                  </span>
                </div>
                <Button variant="primary" type="submit" className="w-100" disabled={loading}>
                  {loading ? 'Đang xử lý...' : 'Đặt hàng'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Cart;


