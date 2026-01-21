import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import { categoryAPI, themeAPI } from '../../services/api';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [themes, setThemes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, themesRes] = await Promise.all([
          categoryAPI.getAll(),
          themeAPI.getAll()
        ]);
        setCategories(categoriesRes.data || []);
        setThemes(themesRes.data || []);
      } catch (error) {
        console.error('Error fetching navigation data:', error);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="light" expand="lg" style={{ zIndex: 1030, position: 'relative' }}>
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" style={{ color: '#ff69b4', fontWeight: 'bold' }}>
          🍰 MoMocake
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <NavDropdown title={<strong>Danh mục bánh</strong>} id="categories-dropdown" className="nav-menu-item">
              <NavDropdown.Item as={Link} to="/cakes">
                Tất cả danh mục
              </NavDropdown.Item>
              <NavDropdown.Divider />
              {categories.map((category) => (
                <NavDropdown.Item key={category.id} as={Link} to={`/cakes?categoryId=${category.id}`}>
                  {category.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <NavDropdown title={<strong>Chủ đề</strong>} id="themes-dropdown" className="nav-menu-item">
              <NavDropdown.Item as={Link} to="/themes">
                Tất cả chủ đề
              </NavDropdown.Item>
              <NavDropdown.Divider />
              {themes.map((theme) => (
                <NavDropdown.Item key={theme.id} as={Link} to={`/themes#${theme.id}`}>
                  {theme.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
          </Nav>
          <Nav>
            {isAuthenticated ? (
              <>
                {user?.role === 'CUSTOMER' && (
                  <>
                    <Nav.Link as={Link} to="/cart">Giỏ hàng</Nav.Link>
                    <Nav.Link as={Link} to="/orders">Đơn hàng của tôi</Nav.Link>
                  </>
                )}
                {isAdmin && (
                  <Nav.Link as={Link} to="/admin">Quản trị</Nav.Link>
                )}
                <NavDropdown title={user?.fullName || user?.username} id="user-nav-dropdown">
                  <NavDropdown.Item onClick={handleLogout}>Đăng xuất</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  <span style={{ marginRight: '5px' }}>🔐</span>Đăng nhập
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  <span style={{ marginRight: '5px' }}>✍️</span>Đăng ký
                </Nav.Link>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;


