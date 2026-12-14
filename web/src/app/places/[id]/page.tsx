'use client';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button, Card, Col, Flex, Form, Input, Rate, Row, Upload } from 'antd';
import { api, img, showErrors } from '../../../lib/api';
import type { PlaceFull } from '@/src/lib/types';
import { useUser } from '@/src/store/user.store';
import Stamp from '@/src/components/Stemp';

const marks = [
  ['foodRating', 'Кухня'],
  ['serviceRating', 'Обслуживание'],
  ['interiorRating', 'Обстановка'],
] as const;

export default function PlacePage() {
  const { id } = useParams<{ id: string }>();
  const user = useUser((s) => s.user);
  const [place, setPlace] = useState<PlaceFull | null>(null);
  const [reviewForm] = Form.useForm();
  const [photoForm] = Form.useForm();
  const load = useCallback(() => api.get(`/places/${id}`).then((r) => setPlace(r.data)), [id]);
  useEffect(() => {
    load();
  }, [load]);
  if (!place) return <p>Загрузка…</p>;

  const addReview = async (v: object) => {
    try {
      await api.post(`/places/${id}/reviews`, v);
      reviewForm.resetFields();
      await load();
    } catch (e) {
      showErrors(reviewForm, e, 'text');
    }
  };
  const addPhoto = async (v: any) => {
    const data = new FormData();
    data.append('image', v.image[0].originFileObj);
    try {
      await api.post(`/places/${id}/photos`, data);
      photoForm.resetFields();
      await load();
    } catch (e) {
      showErrors(photoForm, e, 'image');
    }
  };
  const show = (n: number | null) => (n === null ? 'Нет оценок' : n.toFixed(1));

  return (
    <Flex vertical gap={24}>
      <img className="hero" src={img(place.image)} alt={place.title} />
      <h1>{place.title}</h1>
      <p>{place.description}</p>
      <Flex gap={24} align="center" wrap>
        <Stamp value={place.total} />
        <div>
          Кухня: {show(place.food)}
          <br />
          Обслуживание: {show(place.service)}
          <br />
          Обстановка: {show(place.interior)}
          <br />
          Отзывов: {place.reviewsCount}
        </div>
      </Flex>

      <h2>Галерея</h2>
      <Row gutter={[12, 12]}>
        {place.photos.map((p) => (
          <Col key={p.id} xs={12} md={6}>
            <img className="gallery" src={img(p.file)} alt={place.title} />
          </Col>
        ))}
      </Row>

      <h2>Отзывы</h2>
      {place.reviews.map((r) => (
        <Card key={r.id} title={r.author} extra={new Date(r.createdAt).toLocaleDateString('ru-RU')}>
          <p>{r.text}</p>
          <small>
            Кухня: {r.foodRating}, обслуживание: {r.serviceRating}, обстановка: {r.interiorRating}
          </small>
        </Card>
      ))}

      {user && (
        <>
          <Card title="Оставить отзыв">
            <Form form={reviewForm} layout="vertical" onFinish={addReview}>
              <Form.Item
                name="text"
                label="Текст"
                rules={[{ required: true, whitespace: true, message: 'Введите текст' }]}
              >
                <Input.TextArea rows={3} />
              </Form.Item>
              {marks.map(([name, label]) => (
                <Form.Item
                  key={name}
                  name={name}
                  label={label}
                  rules={[{ required: true, message: 'Поставьте оценку' }]}
                >
                  <Rate allowClear={false} />
                </Form.Item>
              ))}
              <Button type="primary" htmlType="submit">
                Отправить отзыв
              </Button>
            </Form>
          </Card>
          <Card title="Добавить фото">
            <Form form={photoForm} onFinish={addPhoto}>
              <Form.Item
                name="image"
                valuePropName="fileList"
                getValueFromEvent={(e) => e.fileList}
                rules={[{ required: true, message: 'Выберите фото' }]}
              >
                <Upload
                  beforeUpload={() => false}
                  maxCount={1}
                  accept="image/jpeg,image/png,image/webp"
                >
                  <Button>Выбрать файл</Button>
                </Upload>
              </Form.Item>
              <Button htmlType="submit">Загрузить фото</Button>
            </Form>
          </Card>
        </>
      )}
    </Flex>
  );
}
