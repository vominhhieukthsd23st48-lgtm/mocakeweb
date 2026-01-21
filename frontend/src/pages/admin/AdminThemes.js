import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { themeAPI, adminAPI } from '../../services/api';

const AdminThemes = () => {
  const [themes, setThemes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTheme, setEditingTheme] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    imageUrl: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await themeAPI.getAll();
      setThemes(response.data);
    } catch (error) {
      console.error('Error fetching themes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (theme = null) => {
    if (theme) {
      setEditingTheme(theme);
      setFormData({
        name: theme.name,
        description: theme.description || '',
        imageUrl: theme.imageUrl || ''
      });
    } else {
      setEditingTheme(null);
      setFormData({
        name: '',
        description: '',
        imageUrl: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTheme(null);
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      if (editingTheme) {
        await adminAPI.updateTheme(editingTheme.id, formData);
        setMessage({ type: 'success', text: 'Cập nhật chủ đề thành công!' });
      } else {
        await adminAPI.createTheme(formData);
        setMessage({ type: 'success', text: 'Tạo chủ đề thành công!' });
      }
      fetchData();
      setTimeout(() => {
        handleCloseModal();
      }, 1500);
    } catch (error) {
      console.error('Error creating/updating theme:', error);
      let errorMessage = 'Có lỗi xảy ra. Vui lòng thử lại.';
      
      if (error.response?.data) {
        if (typeof error.response.data === 'object' && error.response.data.error) {
          errorMessage = error.response.data.error;
        } else if (typeof error.response.data === 'object') {
          const errors = Object.values(error.response.data).join(', ');
          errorMessage = errors || errorMessage;
        } else {
          errorMessage = error.response.data.message || error.response.data;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessage({ type: 'danger', text: errorMessage });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa chủ đề này?')) {
      try {
        await adminAPI.deleteTheme(id);
        fetchData();
      } catch (error) {
        alert('Xóa chủ đề thất bại. Vui lòng thử lại.');
      }
    }
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý chủ đề</h2>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          Thêm chủ đề mới
        </Button>
      </div>

      <Table responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Mô tả</th>
            <th>Hình ảnh</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {themes.map((theme) => (
            <tr key={theme.id}>
              <td>{theme.id}</td>
              <td>{theme.name}</td>
              <td>{theme.description}</td>
              <td>
                {theme.imageUrl && (
                  <img src={theme.imageUrl} alt={theme.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                )}
              </td>
              <td>
                <Button variant="warning" size="sm" onClick={() => handleOpenModal(theme)} className="me-2">
                  Sửa
                </Button>
                <Button variant="danger" size="sm" onClick={() => handleDelete(theme.id)}>
                  Xóa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{editingTheme ? 'Sửa chủ đề' : 'Thêm chủ đề mới'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {message.text && <Alert variant={message.type}>{message.text}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Tên chủ đề *</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Mô tả</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>URL hình ảnh</Form.Label>
              <Form.Control
                type="text"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="Nhập URL hình ảnh"
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Hủy
            </Button>
            <Button variant="primary" type="submit">
              {editingTheme ? 'Cập nhật' : 'Tạo mới'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AdminThemes;


