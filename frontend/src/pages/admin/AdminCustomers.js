import React, { useEffect, useState } from 'react';
import { Container, Table, Alert } from 'react-bootstrap';
import { adminAPI } from '../../services/api';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await adminAPI.getAllCustomers();
      setCustomers(response.data || []);
    } catch (error) {
      console.error('Error fetching customers:', error);
      setError('Không thể tải danh sách khách hàng. Vui lòng thử lại.');
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  if (error) {
    return (
      <Container className="my-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý khách hàng</h2>
        <div className="text-muted">
          Tổng số: <strong>{customers.length}</strong> khách hàng
        </div>
      </div>

      {customers.length === 0 ? (
        <div className="text-center p-5">
          <p className="text-muted">Chưa có khách hàng nào.</p>
        </div>
      ) : (
        <Table responsive striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên đăng nhập</th>
              <th>Họ và tên</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Địa chỉ</th>
              <th>Ngày đăng ký</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
                <td><strong>{customer.username}</strong></td>
                <td>{customer.fullName || '-'}</td>
                <td>{customer.email}</td>
                <td>{customer.phoneNumber || '-'}</td>
                <td>{customer.address || '-'}</td>
                <td>
                  {customer.createdAt
                    ? new Date(customer.createdAt).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default AdminCustomers;




