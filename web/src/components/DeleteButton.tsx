'use client';
import { Button, Popconfirm } from 'antd';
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
    await api.delete(url);
    await onDone();
  };
  return (
    <Popconfirm title="Удалить?" okText="Да" cancelText="Нет" onConfirm={remove}>
      <Button danger size="small">
        Удалить
      </Button>
    </Popconfirm>
  );
}
