import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AdminCakes from './AdminCakes';
import AdminOrders from './AdminOrders';
import AdminCategories from './AdminCategories';
import AdminThemes from './AdminThemes';
import AdminCustomers from './AdminCustomers';

const AdminDashboard = () => {
  const location = useLocation();

  return (
    <Container className="my-5">
      <Row>
        <Col md={3}>
          <Card>
            <Card.Body>
              <h5>Quản trị</h5>
              <nav className="nav flex-column">
                <Link
                  to="/admin/cakes"
                  className={`nav-link ${location.pathname.includes('/cakes') ? 'active' : ''}`}
                >
                  Quản lý bánh
                </Link>
                <Link
                  to="/admin/categories"
                  className={`nav-link ${location.pathname.includes('/categories') ? 'active' : ''}`}
                >
                  Quản lý danh mục
                </Link>
                <Link
                  to="/admin/orders"
                  className={`nav-link ${location.pathname.includes('/orders') ? 'active' : ''}`}
                >
                  Quản lý đơn hàng
                </Link>
                <Link
                  to="/admin/themes"
                  className={`nav-link ${location.pathname.includes('/themes') ? 'active' : ''}`}
                >
                  Quản lý chủ đề
                </Link>
                <Link
                  to="/admin/customers"
                  className={`nav-link ${location.pathname.includes('/customers') ? 'active' : ''}`}
                >
                  Quản lý khách hàng
                </Link>
              </nav>
            </Card.Body>
          </Card>
        </Col>
        <Col md={9}>
          <Routes>
            <Route path="cakes" element={<AdminCakes />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="themes" element={<AdminThemes />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="" element={<AdminCakes />} />
          </Routes>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;


