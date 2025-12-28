# 📸 Hướng Dẫn Sử Dụng API Upload Ảnh Cho Product

## 📋 Mục Lục

1. [Tổng Quan](#tổng-quan)
2. [Upload Ảnh Đơn](#upload-ảnh-đơn)
3. [Upload Nhiều Ảnh](#upload-nhiều-ảnh)
4. [Lấy Danh Sách Ảnh Của Product](#lấy-danh-sách-ảnh-của-product)
5. [Xóa Ảnh](#xóa-ảnh)
6. [Convert Base64 Sang File](#convert-base64-sang-file)
7. [Ví Dụ Code](#ví-dụ-code)

---

## 📖 Tổng Quan

API upload ảnh hỗ trợ:

- ✅ Upload ảnh đơn hoặc nhiều ảnh cùng lúc
- ✅ Tự động tối ưu hóa ảnh (optimize)
- ✅ Tự động tạo thumbnail (small, medium, large)
- ✅ Lưu thông tin ảnh vào database
- ✅ Hỗ trợ các định dạng: JPEG, PNG, GIF, WebP
- ✅ Giới hạn: 10MB/ảnh, tối đa 10 ảnh/lần

**Base URL:** `http://localhost:8888/api/images`

---

## 📤 Upload Ảnh Đơn

### Endpoint

```
POST /api/images/upload
```

### Authentication

✅ Yêu cầu: Bearer Token (JWT)

### Request

**Content-Type:** `multipart/form-data`

**Form Data:**
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `image` | File | ✅ Yes | - | File ảnh cần upload |
| `category` | String | ❌ No | `product` | Loại ảnh: `product`, `user`, `review` |
| `productId` | UUID | ❌ No | `null` | ID của product (nếu là ảnh product) |
| `generateThumbs` | Boolean | ❌ No | `true` | Có tạo thumbnail không |
| `optimize` | Boolean | ❌ No | `true` | Có tối ưu hóa ảnh không |

### Response Success (200)

```json
{
  "status": "success",
  "message": "Image uploaded successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "originalName": "product-image.jpg",
    "fileName": "550e8400-e29b-41d4-a716-446655440000.jpg",
    "filePath": "images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
    "fileSize": 245678,
    "mimeType": "image/jpeg",
    "width": 1920,
    "height": 1080,
    "category": "product",
    "productId": "123e4567-e89b-12d3-a456-426614174000",
    "userId": null,
    "isActive": true,
    "url": "/uploads/images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
    "thumbnails": [
      {
        "size": "small",
        "path": "images/thumbnails/2025/01/small_550e8400-e29b-41d4-a716-446655440000.jpg",
        "fileName": "small_550e8400-e29b-41d4-a716-446655440000.jpg"
      },
      {
        "size": "medium",
        "path": "images/thumbnails/2025/01/medium_550e8400-e29b-41d4-a716-446655440000.jpg",
        "fileName": "medium_550e8400-e29b-41d4-a716-446655440000.jpg"
      },
      {
        "size": "large",
        "path": "images/thumbnails/2025/01/large_550e8400-e29b-41d4-a716-446655440000.jpg",
        "fileName": "large_550e8400-e29b-41d4-a716-446655440000.jpg"
      }
    ],
    "createdAt": "2025-01-23T10:30:00.000Z",
    "updatedAt": "2025-01-23T10:30:00.000Z"
  }
}
```

### Response Error (400)

```json
{
  "status": "fail",
  "message": "File too large. Maximum size is 10MB"
}
```

### Ví Dụ cURL

```bash
curl -X POST http://localhost:8888/api/images/upload \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "image=@/path/to/product-image.jpg" \
  -F "category=product" \
  -F "productId=123e4567-e89b-12d3-a456-426614174000" \
  -F "generateThumbs=true" \
  -F "optimize=true"
```

---

## 📤 Upload Nhiều Ảnh

### Endpoint

```
POST /api/images/upload-multiple
```

### Authentication

✅ Yêu cầu: Bearer Token (JWT)

### Request

**Content-Type:** `multipart/form-data`

**Form Data:**
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `images` | File[] | ✅ Yes | - | Mảng các file ảnh (tối đa 10 ảnh) |
| `category` | String | ❌ No | `product` | Loại ảnh |
| `productId` | UUID | ❌ No | `null` | ID của product |
| `generateThumbs` | Boolean | ❌ No | `true` | Có tạo thumbnail không |
| `optimize` | Boolean | ❌ No | `true` | Có tối ưu hóa ảnh không |

### Response Success (200)

```json
{
  "status": "success",
  "message": "5 images uploaded successfully",
  "data": {
    "successful": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "originalName": "product-1.jpg",
        "fileName": "550e8400-e29b-41d4-a716-446655440000.jpg",
        "filePath": "images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
        "url": "/uploads/images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
        ...
      },
      ...
    ],
    "failed": [],
    "count": {
      "total": 5,
      "successful": 5,
      "failed": 0
    }
  }
}
```

### Ví Dụ cURL

```bash
curl -X POST http://localhost:8888/api/images/upload-multiple \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "images=@/path/to/image1.jpg" \
  -F "images=@/path/to/image2.jpg" \
  -F "images=@/path/to/image3.jpg" \
  -F "category=product" \
  -F "productId=123e4567-e89b-12d3-a456-426614174000"
```

---

## 📥 Lấy Danh Sách Ảnh Của Product

### Endpoint

```
GET /api/images/product/:productId
```

### Authentication

❌ Không yêu cầu

### Parameters

| Parameter   | Type | Required | Description    |
| ----------- | ---- | -------- | -------------- |
| `productId` | UUID | ✅ Yes   | ID của product |

### Response Success (200)

```json
{
  "status": "success",
  "data": {
    "images": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "originalName": "product-image.jpg",
        "fileName": "550e8400-e29b-41d4-a716-446655440000.jpg",
        "filePath": "images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
        "url": "/uploads/images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
        "width": 1920,
        "height": 1080,
        "category": "product",
        "productId": "123e4567-e89b-12d3-a456-426614174000",
        ...
      },
      ...
    ],
    "count": 5
  }
}
```

### Ví Dụ cURL

```bash
curl -X GET http://localhost:8888/api/images/product/123e4567-e89b-12d3-a456-426614174000
```

---

## 🗑️ Xóa Ảnh

### Endpoint

```
DELETE /api/images/:id
```

### Authentication

✅ Yêu cầu: Bearer Token (JWT)

### Parameters

| Parameter | Type | Required | Description        |
| --------- | ---- | -------- | ------------------ |
| `id`      | UUID | ✅ Yes   | ID của ảnh cần xóa |

### Response Success (200)

```json
{
  "status": "success",
  "message": "Image deleted successfully"
}
```

### Ví Dụ cURL

```bash
curl -X DELETE http://localhost:8888/api/images/550e8400-e29b-41d4-a716-446655440000 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## 🔄 Convert Base64 Sang File

### Endpoint

```
POST /api/images/convert/base64
```

### Authentication

✅ Yêu cầu: Bearer Token (JWT)

### Request Body

```json
{
  "base64Data": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD...",
  "category": "product",
  "productId": "123e4567-e89b-12d3-a456-426614174000"
}
```

### Response Success (200)

```json
{
  "status": "success",
  "message": "Base64 converted to file successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "fileName": "550e8400-e29b-41d4-a716-446655440000.jpg",
    "filePath": "images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
    "url": "/uploads/images/product/2025/01/550e8400-e29b-41d4-a716-446655440000.jpg",
    ...
  }
}
```

---

## 💻 Ví Dụ Code

### JavaScript (Fetch API)

#### Upload Ảnh Đơn

```javascript
const uploadProductImage = async (file, productId, token) => {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("category", "product");
  formData.append("productId", productId);
  formData.append("generateThumbs", "true");
  formData.append("optimize", "true");

  const response = await fetch("http://localhost:8888/api/images/upload", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const result = await response.json();
  return result;
};

// Sử dụng
const fileInput = document.querySelector('input[type="file"]');
const file = fileInput.files[0];
const productId = "123e4567-e89b-12d3-a456-426614174000";
const token = "YOUR_JWT_TOKEN";

uploadProductImage(file, productId, token)
  .then((result) => {
    console.log("Upload thành công:", result.data);
    console.log("URL ảnh:", result.data.url);
  })
  .catch((error) => {
    console.error("Lỗi upload:", error);
  });
```

#### Upload Nhiều Ảnh

```javascript
const uploadMultipleProductImages = async (files, productId, token) => {
  const formData = new FormData();

  // Thêm tất cả file vào formData
  Array.from(files).forEach((file) => {
    formData.append("images", file);
  });

  formData.append("category", "product");
  formData.append("productId", productId);

  const response = await fetch(
    "http://localhost:8888/api/images/upload-multiple",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    }
  );

  const result = await response.json();
  return result;
};
```

#### Lấy Danh Sách Ảnh Của Product

```javascript
const getProductImages = async (productId) => {
  const response = await fetch(
    `http://localhost:8888/api/images/product/${productId}`
  );

  const result = await response.json();
  return result.data.images;
};

// Sử dụng
const productId = "123e4567-e89b-12d3-a456-426614174000";
getProductImages(productId).then((images) => {
  console.log(`Có ${images.length} ảnh`);
  images.forEach((image) => {
    console.log("URL:", image.url);
  });
});
```

### React Example

```jsx
import React, { useState } from 'react';

const ProductImageUpload = ({ productId, token }) => {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState([]);

  const handleFileChange = async (e) => {
    const files = e.target.files;
    if (files.length === 0) return;

    setUploading(true);
    const formData = new FormData();

    Array.from(files).forEach(file => {
      formData.append('images', file);
    });

    formData.append('category', 'product');
    formData.append('productId', productId);

    try {
      const response = await fetch('http://localhost:8888/api/images/upload-multiple', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      const result = await response.json();

      if (result.status === 'success') {
        setImages(prev => [...prev, ...result.data.successful]);
        alert(`${result.data.count.successful} ảnh đã được upload thành công!`);
      }
    } catch (error) {
      console.error('Lỗi upload:', error);
      alert('Có lỗi xảy ra khi upload ảnh');
    } finally {
      setUploading(false);
  };

  return (
    <div>
      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
        disabled={uploading}
      />
      {uploading && <p>Đang upload...</p>}

      <div className="image-grid">
        {images.map(image => (
          <img
            key={image.id}
            src={`http://localhost:8888${image.url}`}
            alt={image.originalName}
            style={{ width: '200px', height: '200px', objectFit: 'cover' }}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductImageUpload;
```

### Axios Example

```javascript
import axios from "axios";

const uploadProductImage = async (file, productId, token) => {
  const formData = new FormData();
  formData.append("image", file);
  formData.append("category", "product");
  formData.append("productId", productId);

  try {
    const response = await axios.post(
      "http://localhost:8888/api/images/upload",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    throw error.response?.data || error;
  }
};
```

---

## ⚠️ Lưu Ý Quan Trọng

1. **File Size:** Tối đa 10MB mỗi ảnh
2. **File Count:** Tối đa 10 ảnh mỗi lần upload (upload-multiple)
3. **File Types:** Chỉ chấp nhận: JPEG, JPG, PNG, GIF, WebP
4. **Authentication:** Hầu hết endpoints yêu cầu JWT token (trừ GET)
5. **URL Ảnh:** Sử dụng `http://localhost:8888/uploads/{filePath}` để truy cập ảnh
6. **Thumbnails:** Tự động tạo 3 kích thước: small, medium, large

---

## 🔗 Các Endpoint Khác

- `GET /api/images/health` - Health check
- `GET /api/images/:id` - Lấy thông tin ảnh theo ID
- `POST /api/images/admin/cleanup` - Dọn dẹp file orphan (Admin only)

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề, vui lòng kiểm tra:

1. Token JWT còn hợp lệ không
2. File size có vượt quá 10MB không
3. File format có được hỗ trợ không
4. Product ID có tồn tại không
