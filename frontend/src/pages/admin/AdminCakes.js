import React, { useEffect, useState } from 'react';
import { Container, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { cakeAPI, categoryAPI, themeAPI, adminAPI } from '../../services/api';

const AdminCakes = () => {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [themes, setThemes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCake, setEditingCake] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    status: 'AVAILABLE',
    category: { id: null },
    theme: { id: null }
  });
  const [imageUploadMethod, setImageUploadMethod] = useState('file'); // 'file' or 'url'
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AdminCakes.js:28',message:'fetchData entry',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'5'})}).catch(()=>{});
    // #endregion
    try {
      setLoading(true);
      // Fetch all cakes including non-available ones for admin
      const [cakesRes, categoriesRes, themesRes] = await Promise.all([
        cakeAPI.getAll({ all: 'true' }),
        categoryAPI.getAll(),
        themeAPI.getAll()
      ]);
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AdminCakes.js:37',message:'API calls completed',data:{cakesResStatus:cakesRes?.status,cakesDataType:typeof cakesRes?.data,cakesIsArray:Array.isArray(cakesRes?.data),cakesLength:Array.isArray(cakesRes?.data)?cakesRes.data.length:null},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'3'})}).catch(()=>{});
      // #endregion
      
      const cakes = cakesRes.data || [];
      const categories = categoriesRes.data || [];
      const themes = themesRes.data || [];
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AdminCakes.js:42',message:'Before setState',data:{cakesLength:cakes.length,categoriesLength:categories.length,themesLength:themes.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'5'})}).catch(()=>{});
      // #endregion
      
      console.log('Cakes loaded:', cakes);
      console.log('Categories loaded:', categories);
      console.log('Themes loaded:', themes);
      
      setCakes(cakes);
      setCategories(categories);
      setThemes(themes);
      
      // Force re-render
      if (cakes.length === 0) {
        console.warn('No cakes found in response');
      }
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/58fc7eea-f33c-4c2d-9c5d-924a604e9240',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'AdminCakes.js:54',message:'fetchData error caught',data:{errorMessage:error.message,errorStatus:error.response?.status,errorData:error.response?.data},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'6'})}).catch(()=>{});
      // #endregion
      console.error('Error fetching data:', error);
      console.error('Error details:', error.response?.data || error.message);
      setCakes([]);
      setCategories([]);
      setThemes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = async (cake = null) => {
    // Refresh categories and themes before opening modal
    try {
      const [categoriesRes, themesRes] = await Promise.all([
        categoryAPI.getAll(),
        themeAPI.getAll()
      ]);
      setCategories(categoriesRes.data || []);
      setThemes(themesRes.data || []);
    } catch (error) {
      console.error('Error fetching categories/themes:', error);
    }
    
    if (cake) {
      setEditingCake(cake);
      setFormData({
        name: cake.name,
        description: cake.description || '',
        price: cake.price.toString(),
        imageUrl: cake.imageUrl || '',
        status: cake.status,
        category: { id: cake.category?.id || null },
        theme: { id: cake.theme?.id || null }
      });
      setImageUploadMethod(cake.imageUrl ? (cake.imageUrl.startsWith('http') ? 'url' : 'file') : 'file');
    } else {
      setEditingCake(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        imageUrl: '',
        status: 'AVAILABLE',
        category: { id: null },
        theme: { id: null }
      });
      setImageUploadMethod('file');
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCake(null);
    setMessage({ type: '', text: '' });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'danger', text: 'File phải là hình ảnh!' });
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ type: 'danger', text: 'File không được vượt quá 5MB!' });
      return;
    }

    try {
      setMessage({ type: 'info', text: 'Đang tải ảnh lên...' });
      
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:8080/api/upload/image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      const data = await response.json();
      setFormData(prev => ({ ...prev, imageUrl: data.url }));
      setMessage({ type: 'success', text: 'Tải ảnh lên thành công!' });
      
      // Clear message after 2 seconds
      setTimeout(() => {
        setMessage({ type: '', text: '' });
      }, 2000);
    } catch (error) {
      console.error('Upload error:', error);
      setMessage({ type: 'danger', text: error.message || 'Tải ảnh lên thất bại!' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      if (!formData.category.id) {
        setMessage({ type: 'danger', text: 'Vui lòng chọn danh mục!' });
        return;
      }
      
      const cakeData = {
        ...formData,
        price: parseFloat(formData.price),
        category: { id: parseInt(formData.category.id) },
        theme: formData.theme.id ? { id: parseInt(formData.theme.id) } : null
      };

      let response;
      if (editingCake) {
        response = await adminAPI.updateCake(editingCake.id, cakeData);
        setMessage({ type: 'success', text: 'Cập nhật bánh thành công!' });
      } else {
        response = await adminAPI.createCake(cakeData);
        setMessage({ type: 'success', text: 'Tạo bánh thành công!' });
      }
      
      // Refresh data immediately
      await fetchData();
      
      setTimeout(() => {
        handleCloseModal();
      }, 1500);
    } catch (error) {
      console.error('Error creating/updating cake:', error);
      const errorMessage = error.response?.data?.error || error.response?.data?.message || error.message || 'Có lỗi xảy ra. Vui lòng thử lại.';
      setMessage({ type: 'danger', text: errorMessage });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bánh này?')) {
      try {
        await adminAPI.deleteCake(id);
        fetchData();
      } catch (error) {
        alert('Xóa bánh thất bại. Vui lòng thử lại.');
      }
    }
  };

  if (loading) {
    return <div className="text-center p-5">Đang tải...</div>;
  }

  return (
    <Container>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Quản lý bánh</h2>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          Thêm bánh mới
        </Button>
      </div>

      {cakes.length === 0 ? (
        <div className="text-center p-5">
          <p className="text-muted">Chưa có bánh nào. Hãy thêm bánh mới!</p>
        </div>
      ) : (
        <Table responsive striped bordered hover>
          <thead>
            <tr>
              <th>ID</th>
              <th>Hình ảnh</th>
              <th>Tên</th>
              <th>Mô tả</th>
              <th>Danh mục</th>
              <th>Chủ đề</th>
              <th>Giá</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {cakes.map((cake) => (
              <tr key={cake.id}>
                <td>{cake.id}</td>
                <td>
                  {cake.imageUrl ? (
                    <img 
                      src={cake.imageUrl.startsWith('http') ? cake.imageUrl : `http://localhost:8080${cake.imageUrl}`}
                      alt={cake.name}
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/80?text=No+Image';
                      }}
                    />
                  ) : (
                    <div style={{ width: '80px', height: '80px', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}>
                      <small className="text-muted">No Image</small>
                    </div>
                  )}
                </td>
                <td><strong>{cake.name}</strong></td>
                <td style={{ maxWidth: '200px' }}>
                  <small>{cake.description ? (cake.description.length > 100 ? cake.description.substring(0, 100) + '...' : cake.description) : 'Chưa có mô tả'}</small>
                </td>
                <td>{cake.category?.name || 'N/A'}</td>
                <td>{cake.theme?.name || '-'}</td>
                <td>
                  <strong className="text-primary">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(cake.price)}
                  </strong>
                </td>
                <td>
                  <span className={`badge ${
                    cake.status === 'AVAILABLE' ? 'bg-success' : 
                    cake.status === 'OUT_OF_STOCK' ? 'bg-warning' : 
                    'bg-secondary'
                  }`}>
                    {cake.status === 'AVAILABLE' ? 'Còn hàng' : 
                     cake.status === 'OUT_OF_STOCK' ? 'Hết hàng' : 
                     'Ngừng bán'}
                  </span>
                </td>
                <td>
                  <Button variant="warning" size="sm" onClick={() => handleOpenModal(cake)} className="me-2">
                    Sửa
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(cake.id)}>
                    Xóa
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{editingCake ? 'Sửa bánh' : 'Thêm bánh mới'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {message.text && <Alert variant={message.type}>{message.text}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Tên bánh *</Form.Label>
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
              <Form.Label>Giá *</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Hình ảnh</Form.Label>
              <div className="mb-2">
                <Form.Check
                  type="radio"
                  label="Chọn file từ máy tính"
                  name="imageMethod"
                  id="imageMethodFile"
                  checked={imageUploadMethod === 'file'}
                  onChange={() => {
                    setImageUploadMethod('file');
                    setFormData({ ...formData, imageUrl: '' });
                  }}
                />
                <Form.Check
                  type="radio"
                  label="Nhập URL từ internet"
                  name="imageMethod"
                  id="imageMethodUrl"
                  checked={imageUploadMethod === 'url'}
                  onChange={() => {
                    setImageUploadMethod('url');
                    setFormData({ ...formData, imageUrl: '' });
                  }}
                />
              </div>
              {imageUploadMethod === 'file' ? (
                <div className="mb-2">
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  <Form.Text className="text-muted">
                    Chọn file ảnh từ máy tính (JPG, PNG, GIF - tối đa 5MB)
                  </Form.Text>
                </div>
              ) : (
                <div className="mb-2">
                  <Form.Control
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  />
                  <Form.Text className="text-muted">
                    Nhập URL hình ảnh từ internet
                  </Form.Text>
                </div>
              )}
              {formData.imageUrl && (
                <div className="mt-2">
                  <img 
                    src={formData.imageUrl.startsWith('http') ? formData.imageUrl : `http://localhost:8080${formData.imageUrl}`}
                    alt="Preview" 
                    style={{ maxWidth: '200px', maxHeight: '200px', border: '1px solid #ddd', borderRadius: '4px' }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Danh mục *</Form.Label>
              {categories.length === 0 ? (
                <div>
                  <Form.Control type="text" value="Chưa có danh mục nào" disabled />
                  <Form.Text className="text-danger">
                    Vui lòng tạo danh mục trước khi thêm bánh!
                  </Form.Text>
                </div>
              ) : (
                <Form.Select
                  value={formData.category.id || ''}
                  onChange={(e) => setFormData({ ...formData, category: { id: e.target.value ? parseInt(e.target.value) : null } })}
                  required
                >
                  <option value="">-- Chọn danh mục --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </Form.Select>
              )}
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Chủ đề</Form.Label>
              {themes.length === 0 ? (
                <div>
                  <Form.Control type="text" value="Chưa có chủ đề nào" disabled />
                  <Form.Text className="text-muted">
                    Chủ đề là tùy chọn. Bạn có thể tạo chủ đề trong "Quản lý chủ đề"
                  </Form.Text>
                </div>
              ) : (
                <Form.Select
                  value={formData.theme.id || ''}
                  onChange={(e) => setFormData({ ...formData, theme: { id: e.target.value ? parseInt(e.target.value) : null } })}
                >
                  <option value="">-- Chọn chủ đề (tùy chọn) --</option>
                  {themes.map((theme) => (
                    <option key={theme.id} value={theme.id}>
                      {theme.name}
                    </option>
                  ))}
                </Form.Select>
              )}
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Trạng thái</Form.Label>
              <Form.Select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="AVAILABLE">Còn hàng</option>
                <option value="OUT_OF_STOCK">Hết hàng</option>
                <option value="DISCONTINUED">Ngừng bán</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Hủy
            </Button>
            <Button variant="primary" type="submit">
              {editingCake ? 'Cập nhật' : 'Tạo mới'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default AdminCakes;


