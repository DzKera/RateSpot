'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button, Card, Col, Flex, Form, Input, Rate, Row, Upload } from 'antd';
import { api, img, showErrors } from '../../../lib/api';
import type { PlaceFull } from '../../../lib/types';
import { useUser } from '../../../store/user.store';
import Stamp from '../../../components/Stemp';
import DeleteButton from '@/src/components/DeleteButton';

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

  if (!place) return <div className="empty-state">Загрузка заведения...</div>;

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

  const show = (n: number | null) => (n === null ? '—' : n.toFixed(1));

  const photos = place.photos ?? [];
  const reviews = place.reviews ?? [];

  return (
    <div className="detail-page">
      <div className="breadcrumb">
        <a href="/">Главная</a>
        <span>/</span>
        <span>{place.title}</span>
      </div>

      <section className="detail-hero">
        <img className="detail-cover" src={img(place.image)} alt={place.title} />
        <div className="detail-overlay" />
        <div className="detail-title">
          <span className="eyebrow">МЕСТО ДЛЯ ВПЕЧАТЛЕНИЙ</span>
          <h1>{place.title}</h1>
          <p>{place.description}</p>
        </div>
      </section>

      <section className="rating-panel">
        <div className="rating-main">
          <Stamp value={place.total} />
          <div>
            <strong>Общая оценка</strong>
            <span>{place.reviewsCount} отзывов посетителей</span>
          </div>
        </div>

        <div className="rating-item">
          <span>Кухня</span>
          <strong>{show(place.food)}</strong>
        </div>
        <div className="rating-item">
          <span>Обслуживание</span>
          <strong>{show(place.service)}</strong>
        </div>
        <div className="rating-item">
          <span>Обстановка</span>
          <strong>{show(place.interior)}</strong>
        </div>
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ФОТОГРАФИИ</span>
            <h2>Галерея</h2>
          </div>
          <span className="places-count">{photos.length} фото</span>
        </div>

        {photos.length === 0 ? (
          <p className="empty-state">Фотографий пока нет.</p>
        ) : (
          <Row gutter={[16, 16]}>
            {photos.map((p) => (
              <Col key={p.id} xs={12} md={8} lg={6}>
                <div className="gallery-item">
                  <img className="gallery" src={img(p.file)} alt={place.title} />
                  <div className="gallery-actions">
                    <DeleteButton url={`/photos/${p.id}`} onDone={load} />
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </section>

      <section className="detail-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">ВПЕЧАТЛЕНИЯ ГОСТЕЙ</span>
            <h2>Отзывы</h2>
            <div></div>
          </div>
          <span className="places-count">{reviews.length} отзывов</span>
        </div>

        {reviews.length === 0 ? (
          <p className="empty-state">Пока никто не оставил отзыв.</p>
        ) : (
          <div className="reviews-list">
            {reviews.map((r) => (
              <Card key={r.id} className="review-card">
                <div className="review-header">
                  <div className="review-author">
                    <strong>{r.author}</strong>
                    <span>{new Date(r.createdAt).toLocaleDateString('ru-RU')}</span>
                  </div>
                  <DeleteButton url={`/reviews/${r.id}`} onDone={load} />
                </div>
                <p>{r.text}</p>
                <div className="review-ratings">
                  <span>Кухня: {r.foodRating}/5</span>
                  <span>Сервис: {r.serviceRating}/5</span>
                  <span>Интерьер: {r.interiorRating}/5</span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {user && (
        <section className="forms-grid">
          <Card title="Оставить отзыв" className="form-card">
            <Form form={reviewForm} layout="vertical" onFinish={addReview}>
              <Form.Item
                name="text"
                label="Ваши впечатления"
                rules={[{ required: true, whitespace: true, message: 'Введите текст' }]}
              >
                <Input.TextArea rows={4} placeholder="Расскажите о заведении..." />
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

              <Button type="primary" htmlType="submit" block>
                Опубликовать отзыв
              </Button>
            </Form>
          </Card>

          <Card title="Добавить фотографию" className="form-card">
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
                  <Button block>Выбрать фотографию</Button>
                </Upload>
              </Form.Item>
              <Button htmlType="submit" type="primary" block>
                Загрузить фотографию
              </Button>
            </Form>
          </Card>
        </section>
      )}
    </div>
  );
}
