import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Button, Modal, Form } from 'react-bootstrap';
import { adminAPI } from '../../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await adminAPI.getAllOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (orderId) => {
    try {
      const response = await adminAPI.getOrderById(orderId);
      setSelectedOrder(response.data);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching order details:', error);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      await adminAPI.updateOrderStatus(orderId, newStatus);
      fetchOrders();
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    } catch (error) {
      alert('Cập nhật trạng thái thất bại. Vui lòng thử lại.');
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      PENDING: { variant: 'warning', text: 'Chờ xác nhận' },
      CONFIRMED: { variant: 'info', text: 'Đã xác nhận' },
      IN_PROGRESS: { variant: 'primary', text: 'Đang làm' },
      COMPLETED: { variant: 'success', text: 'Hoàn thành' },
      CANCELLED: { variant: 'danger', text: 'Đã hủy' }
    };
    const statusInfo = statusMap[status] || { variant: 'secondary', text: status };
    return <Badge bg={statusInfo.variant}>{statusInfo.text}</Badge>;
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <Container>
      <h2 className="mb-4">Quản lý đơn hàng</h2>

      <Table responsive>
        <thead>
          <tr>
            <th>Mã đơn</th>
            <th>Khách hàng</th>
            <th>Ngày đặt</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.orderNumber}</td>
              <td>{order.customer?.fullName || order.customer?.username}</td>
              <td>{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
              <td>
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND'
                }).format(order.totalAmount)}
              </td>
              <td>{getStatusBadge(order.status)}</td>
              <td>
                <Button variant="info" size="sm" onClick={() => handleViewDetails(order.id)} className="me-2">
                  Chi tiết
                </Button>
                {order.status === 'PENDING' && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleUpdateStatus(order.id, 'CONFIRMED')}
                  >
                    Xác nhận
                  </Button>
                )}
                {order.status === 'CONFIRMED' && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleUpdateStatus(order.id, 'IN_PROGRESS')}
                  >
                    Bắt đầu làm
                  </Button>
                )}
                {order.status === 'IN_PROGRESS' && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => handleUpdateStatus(order.id, 'COMPLETED')}
                  >
                    Hoàn thành
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Chi tiết đơn hàng: {selectedOrder?.orderNumber}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedOrder && (
            <>
              <p><strong>Khách hàng:</strong> {selectedOrder.customer?.fullName || selectedOrder.customer?.username}</p>
              <p><strong>Địa chỉ giao hàng:</strong> {selectedOrder.deliveryAddress}</p>
              <p><strong>Số điện thoại:</strong> {selectedOrder.phoneNumber}</p>
              <p><strong>Ghi chú:</strong> {selectedOrder.notes || 'Không có'}</p>
              <p><strong>Trạng thái:</strong> {getStatusBadge(selectedOrder.status)}</p>
              <hr />
              <h5>Chi tiết sản phẩm:</h5>
              <Table>
                <thead>
                  <tr>
                    <th>Tên bánh</th>
                    <th>Số lượng</th>
                    <th>Đơn giá</th>
                    <th>Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.orderItems?.map((item, index) => (
                    <tr key={index}>
                      <td>{item.cake?.name}</td>
                      <td>{item.quantity}</td>
                      <td>
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(item.unitPrice)}
                      </td>
                      <td>
                        {new Intl.NumberFormat('vi-VN', {
                          style: 'currency',
                          currency: 'VND'
                        }).format(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <p className="text-end"><strong>Tổng tiền: </strong>
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND'
                }).format(selectedOrder.totalAmount)}
              </p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          {selectedOrder && (
            <>
              {selectedOrder.status === 'PENDING' && (
                <Button variant="success" onClick={() => handleUpdateStatus(selectedOrder.id, 'CONFIRMED')}>
                  Xác nhận đơn
                </Button>
              )}
              {selectedOrder.status === 'CONFIRMED' && (
                <Button variant="primary" onClick={() => handleUpdateStatus(selectedOrder.id, 'IN_PROGRESS')}>
                  Bắt đầu làm
                </Button>
              )}
              {selectedOrder.status === 'IN_PROGRESS' && (
                <Button variant="success" onClick={() => handleUpdateStatus(selectedOrder.id, 'COMPLETED')}>
                  Hoàn thành
                </Button>
              )}
            </>
          )}
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Đóng
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminOrders;


