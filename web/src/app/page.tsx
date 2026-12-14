'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, img } from '../lib/api';
import type { Place } from '../lib/types';
import Stamp from '../components/Stemp';

export default function Home() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/places')
      .then((r) => setPlaces(r.data))
      .finally(() => setLoading(false));
  }, []);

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
        ) : places.length === 0 ? (
          <p className="empty-state">Пока заведений нет.</p>
        ) : (
          <div className="places-grid">
            {places.map((p) => (
              <Link href={`/places/${p.id}`} key={p.id} className="place-card">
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
