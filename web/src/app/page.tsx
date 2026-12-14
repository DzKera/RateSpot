'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, img } from '../lib/api';
import type { Place } from '../lib/types';
import Stamp from '../components/Stemp';

export default function Home() {
  const [places, setPlaces] = useState<Place[]>([]);
  const load = () => api.get('/places').then((r) => setPlaces(r.data));
  useEffect(() => {
    load();
  }, []);
  return (
    <>
      <h1>Все заведения</h1>
      <div className="grid">
        {places.map((p) => (
          <article key={p.id} className="ticket">
            <Link href={`/places/${p.id}`}>
              <img src={img(p.image)} alt={p.title} />
            </Link>
            <h2>
              <Link href={`/places/${p.id}`}>{p.title}</Link>
            </h2>
            <Stamp value={p.total} />
            <p>
              Отзывов: {p.reviewsCount}, фото: {p.photosCount}
            </p>
          </article>
        ))}
      </div>
    </>
  );
}
