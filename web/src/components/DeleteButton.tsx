'use client';

import { Button, Popconfirm, message } from 'antd';
import { api } from '../lib/api';
import { useUser } from '../store/user.store';

export default function DeleteButton({
  url,
  onDone,
}: {
  url: string;
  onDone: () => Promise<unknown>;
}) {
  const isAdmin = useUser((s) => s.user?.role === 'admin');

  if (!isAdmin) return null;

  const remove = async () => {
    try {
      await api.delete(url);
      await onDone();
      message.success('Заведение удалено');
    } catch (error: any) {
      console.log('Ошибка удаления:', error.response?.status, error.response?.data);
      message.error(error.response?.data?.message || 'Не удалось удалить заведение');
    }
  };

  return (
    <Popconfirm title="Удалить заведение?" okText="Да" cancelText="Нет" onConfirm={remove}>
      <Button danger size="small">
        Удалить
      </Button>
    </Popconfirm>
  );
}
