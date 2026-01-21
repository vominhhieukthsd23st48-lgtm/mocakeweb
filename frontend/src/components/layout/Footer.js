import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <Container>
                <Row>
                    <Col md={12} className="text-center">
                        <h5 className="footer-title fw-bold mb-3">Hộ kinh doanh Mỡ Mỡ Cake & Tea</h5>
                        <div className="footer-info">
                            <p className="mb-2">
                                • Giấy chứng nhận đăng ký hộ kinh doanh số <strong>048174004049</strong> được Phòng Kinh tế xã Hòa Vang, TP. Đà Nẵng cấp ngày 23/7/2025
                            </p>
                            <p className="mb-2">
                                • Địa chỉ: Tổ 2, thôn Nam Thành, xã Hòa Vang, TP. Đà Nẵng
                            </p>
                            <p className="mb-0 copyright-text">
                                • Bản quyền (Copyright) website thuộc về: <strong>Võ Minh Hiếu</strong>
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
