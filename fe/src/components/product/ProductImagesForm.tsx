import React, { useEffect, useState } from 'react';
import { Form, Row, Col, Alert, Upload, Modal, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { UploadFile, UploadProps } from 'antd';
import { useUploadImageMutation } from '../../services/imageApi';

const getBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

const ProductImagesForm: React.FC = () => {
  const form = Form.useFormInstance();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');

  // Local state for file lists
  const [thumbnailFileList, setThumbnailFileList] = useState<UploadFile[]>([]);
  const [imagesFileList, setImagesFileList] = useState<UploadFile[]>([]);

  const [uploadImage] = useUploadImageMutation();

  // Watch form values to sync with file lists (initial load)
  const thumbnailValue = Form.useWatch('thumbnail', form);
  const imagesValue = Form.useWatch('images', form);

  useEffect(() => {
    // Sync thumbnail
    if (thumbnailValue && typeof thumbnailValue === 'string' && thumbnailFileList.length === 0) {
      setThumbnailFileList([
        {
          uid: '-1',
          name: 'thumbnail.png',
          status: 'done',
          url: thumbnailValue,
        },
      ]);
    } else if (!thumbnailValue && thumbnailFileList.length > 0) {
      // Only clear if the form value is explicitly empty (e.g. form reset)
      // But be careful not to clear while uploading or if local state is ahead
      // For now, we trust local state more after init, but if form is reset externally, we need to know.
      // A simple check: if form value is empty but we have files that are 'done', it might be a reset.
      const hasDoneFiles = thumbnailFileList.some(f => f.status === 'done');
      if (hasDoneFiles) {
        setThumbnailFileList([]);
      }
    }

    // Sync images
    if (imagesValue) {
      let urls: string[] = [];
      if (Array.isArray(imagesValue)) {
        urls = imagesValue;
      } else if (typeof imagesValue === 'string') {
        urls = imagesValue.split('\n').filter((url) => url.trim());
      }

      if (urls.length > 0 && imagesFileList.length === 0) {
        setImagesFileList(
          urls.map((url, index) => ({
            uid: `-${index}`,
            name: `image-${index}.png`,
            status: 'done',
            url: url,
          }))
        );
      } else if (urls.length === 0 && imagesFileList.length > 0) {
        const hasDoneFiles = imagesFileList.some(f => f.status === 'done');
        if (hasDoneFiles) {
          setImagesFileList([]);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thumbnailValue, imagesValue]);

  const handleCancel = () => setPreviewOpen(false);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as File);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
    setPreviewTitle(
      file.name || file.url!.substring(file.url!.lastIndexOf('/') + 1)
    );
  };

  const handleThumbnailChange: UploadProps['onChange'] = ({ fileList }) => {
    setThumbnailFileList(fileList);

    // Update form value
    if (fileList.length > 0 && fileList[0].status === 'done') {
      const url = fileList[0].response?.data?.url || fileList[0].url;
      form.setFieldValue('thumbnail', url);
    } else if (fileList.length === 0) {
      form.setFieldValue('thumbnail', '');
    }
  };

  const handleImagesChange: UploadProps['onChange'] = ({ fileList }) => {
    setImagesFileList(fileList);

    // Update form value
    const urls = fileList
      .filter(file => file.status === 'done')
      .map(file => file.response?.data?.url || file.url)
      .filter(Boolean);

    form.setFieldValue('images', urls);
  };

  const customUploadRequest = async (options: any) => {
    const { file, onSuccess, onError } = options;

    try {
      const result = await uploadImage({
        file,
        options: { category: 'product' }
      }).unwrap();

      onSuccess(result);
      message.success(`${file.name} uploaded successfully`);
    } catch (err) {
      console.error('Upload failed:', err);
      onError(err);
      message.error(`${file.name} upload failed.`);
    }
  };

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );

  return (
    <Row gutter={[24, 16]}>
      <Col span={24}>
        <Alert
          message="Hướng dẫn hình ảnh"
          description={
            <div>
              <p>
                <strong>🖼️ Yêu cầu:</strong> Tỷ lệ 1:1 hoặc 4:3, tối thiểu
                400x400px. Định dạng JPG, PNG, WebP.
              </p>
              <p>
                <strong>🎯 Ảnh đại diện (Banner):</strong> Chỉ được tải lên 1 ảnh.
              </p>
              <p>
                <strong>📸 Ảnh sản phẩm:</strong> Có thể tải lên nhiều ảnh.
              </p>
            </div>
          }
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />
      </Col>

      <Col span={24}>
        <Form.Item
          name="thumbnail"
          label="Ảnh đại diện (Banner)"
          rules={[{ required: true, message: 'Vui lòng tải lên ảnh đại diện!' }]}
        >
          <Upload
            listType="picture-card"
            fileList={thumbnailFileList}
            onPreview={handlePreview}
            onChange={handleThumbnailChange}
            customRequest={customUploadRequest}
            maxCount={1}
            accept="image/*"
          >
            {thumbnailFileList.length >= 1 ? null : uploadButton}
          </Upload>
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item
          name="images"
          label="Hình ảnh chi tiết"
        >
          <Upload
            listType="picture-card"
            fileList={imagesFileList}
            onPreview={handlePreview}
            onChange={handleImagesChange}
            customRequest={customUploadRequest}
            multiple
            accept="image/*"
          >
            {uploadButton}
          </Upload>
        </Form.Item>
      </Col>

      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={handleCancel}
      >
        <img alt="example" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </Row>
  );
};

export default ProductImagesForm;
