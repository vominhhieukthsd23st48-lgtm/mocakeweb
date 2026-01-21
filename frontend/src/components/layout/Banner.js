import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './Banner.css';

const Banner = () => {
  const [backgroundImage, setBackgroundImage] = useState(null);

  useEffect(() => {
    // Check if banner image exists
    const img = new Image();
    // In React, public folder files are served from root
    // Try multiple possible paths
    const possiblePaths = [
      '/images/banner-bg.jpg',
      process.env.PUBLIC_URL + '/images/banner-bg.jpg',
      window.location.origin + '/images/banner-bg.jpg'
    ];

    let currentPathIndex = 0;

    const tryLoadImage = () => {
      if (currentPathIndex >= possiblePaths.length) {
        console.warn('Banner image not found. Using gradient background only.');
        setBackgroundImage(null);
        return;
      }

      const imagePath = possiblePaths[currentPathIndex];
      console.log('Trying to load banner image from:', imagePath);

      img.onload = () => {
        console.log('Banner image loaded successfully from:', img.src);
        setBackgroundImage(img.src);
      };

      img.onerror = () => {
        console.warn('Failed to load from:', imagePath);
        currentPathIndex++;
        if (currentPathIndex < possiblePaths.length) {
          img.src = possiblePaths[currentPathIndex];
        } else {
          console.log('Using gradient background only');
          setBackgroundImage(null);
        }
      };

      img.src = imagePath;
    };

    tryLoadImage();
  }, []);

  const bannerStyle = backgroundImage
    ? {
      backgroundImage: `linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%), url(${backgroundImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }
    : {};

  return (
    <div className="banner-section" style={bannerStyle}>
      <div className="banner-overlay">
        <Container>
          <Row className="align-items-center">
            <Col md={12} className="mx-auto text-center text-white">
              <h1 className="banner-title fw-bold mb-2" style={{ color: '#ff69b4', fontSize: '4.5rem' }}>
                🍰 Tiệm bánh Mỡ Mỡ
              </h1>
              <p className="banner-subtitle mb-2 text-nowrap d-inline-block">
                Mỡ Mỡ Cake – Ngọt ngào từ chiếc bánh nhỏ, trọn vẹn trong từng khoảnh khắc
              </p>
              <div className="banner-contact">
                <p className="banner-contact-info">
                  <strong>Liên hệ:</strong> SĐT, Zalo <a href="https://zalo.me/0961279593" target="_blank" rel="noopener noreferrer" className="banner-phone text-decoration-none">0961.27.95.93</a>
                </p>
                <p className="banner-address text-nowrap d-inline-block">
                  <strong>Địa chỉ:</strong> Đường Vành đai (Nam Kỳ Khởi Nghĩa nối dài) - Thôn Nam Thành, xã Hòa Vang, TP.Đà Nẵng
                </p>
              </div>
              <div className="banner-buttons mt-2">
                <Button as={Link} to="/cakes" variant="light" size="sm" className="me-2">
                  Xem sản phẩm
                </Button>
                <Button as={Link} to="/register" variant="outline-light" size="sm">
                  Đăng ký ngay
                </Button>
              </div>
            </Col>
          </Row>
          <Row>
            <Col md={10} className="mx-auto">
              <div className="banner-map mt-3">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.7354670544178!2d108.10002840941979!3d15.975185041887398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421d00774933d7%3A0x71c2a464ad087a9d!2zTeG7oSBN4buhIGNha2UgJiB0ZWE!5e0!3m2!1svi!2s!4v1767378153026!5m2!1svi!2s"
                  width="100%"
                  height="140"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bản đồ Mỡ Mỡ Cake"
                ></iframe>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Banner;

