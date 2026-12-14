'use client';
import { Button, Flex } from 'antd';
import Link from 'next/link';
import { useEffect } from 'react';
import { api } from '../lib/api';
import { useUser } from '../store/user.store';

export default function Header() {
  const { user, ready, setUser } = useUser();
  useEffect(() => {
    api
      .get('/auth/me')
      .then((r) => setUser(r.data))
      .catch(() => setUser(null));
  }, [setUser]);
  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <header className="top">
      <Link href="/" className="logo">
        Рейтинг заведений
      </Link>
      {ready && (
        <Flex gap={8} wrap align="center">
          {user ? (
            <>
              <span>{user.username}</span>
              <Link href="/places/new">
                <Button type="primary">Добавить заведение</Button>
              </Link>
              <Button onClick={logout}>Выйти</Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button>Войти</Button>
              </Link>
              <Link href="/register">
                <Button type="primary">Регистрация</Button>
              </Link>
            </>
          )}
        </Flex>
      )}
    </header>
  );
}
