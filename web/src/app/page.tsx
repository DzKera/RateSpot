'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { api, img } from '../lib/api';
import type { Place } from '../lib/types';
import Stamp from '../components/Stemp';
import DeleteButton from '../components/DeleteButton';

export default function Home() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      const response = await api.get('/places');
      setPlaces(response.data);
    } catch (e) {
      console.error('Ошибка загрузки заведений:', e);
      setError('Не удалось загрузить заведения.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="eyebrow">ВАШ ГОРОД • ВАШ ВЫБОР</span>
          <h1>
            Места, которые
            <br />
            стоит попробовать.
          </h1>
          <p>
            Находите интересные заведения, читайте отзывы и делитесь собственными впечатлениями.
          </p>
          <a href="#places" className="hero-button">
            Исследовать заведения <span>↓</span>
          </a>
        </div>

        <div className="hero-decoration">
          TASTE
          <br />
          &nbsp;PLACE
        </div>
      </section>

      <section className="places-section" id="places">
        <div className="section-heading">
          <div>
            <span className="eyebrow">КАТАЛОГ</span>
            <h2>Популярные места</h2>
            <p>Выбирайте место для следующего впечатления.</p>
          </div>

          <span className="places-count">{places.length} заведений</span>
        </div>

        {loading ? (
          <p className="empty-state">Загружаем заведения...</p>
        ) : error ? (
          <p className="empty-state">{error}</p>
        ) : places.length === 0 ? (
          <p className="empty-state">Пока заведений нет.</p>
        ) : (
          <div className="places-grid">
            {places.map((p) => (
              <div className="place-card" key={p.id}>
                <Link href={`/places/${p.id}`} className="place-card-link">
                  <div className="place-image-wrap">
                    <img src={img(p.image)} alt={p.title} />

                    <div className="place-rating">
                      <Stamp value={p.total} />
                    </div>
                  </div>

                  <div className="place-info">
                    <h3>{p.title}</h3>

                    <div className="place-meta">
                      <span>{p.reviewsCount} отзывов</span>
                      <span>·</span>
                      <span>{p.photosCount} фото</span>
                    </div>

                    <div className="place-link">
                      Смотреть заведение <span>↗</span>
                    </div>
                  </div>
                </Link>
                <div className="place-card-actions">
                  <DeleteButton url={`/places/${p.id}`} onDone={load} />
                </div>{' '}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="bottom-banner">
        <div>
          <span className="eyebrow">ВАШЕ МНЕНИЕ ВАЖНО</span>
          <h2>Нашли любимое место?</h2>
          <p>Поделитесь впечатлениями и помогите другим сделать выбор.</p>
        </div>
      </section>
    </div>
  );
}
