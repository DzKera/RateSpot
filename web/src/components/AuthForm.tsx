'use client';
import { useRouter } from 'next/navigation';
import { Button, Card, Form, Input } from 'antd';
import { api, showErrors } from '../lib/api';
import { useUser } from '../type_interface/Type_Interface';

export default function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const [form] = Form.useForm();
  const router = useRouter();
  const setUser = useUser((s) => s.setUser);
  const title = mode === 'login' ? 'Войти' : 'Зарегистрироваться';
  const submit = async (values: object) => {
    try {
      setUser((await api.post(`/auth/${mode}`, values)).data);
      router.push('/');
    } catch (e) {
      showErrors(form, e, 'password');
    }
  };
  return (
    <Card title={title} style={{ maxWidth: 400, margin: '40px auto' }}>
      <Form form={form} layout="vertical" onFinish={submit}>
        <Form.Item
          name="username"
          label="Имя"
          rules={[
            { required: true, message: 'Введите имя' },
            { min: 3, message: 'Минимум 3 символа' },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Пароль"
          rules={[
            { required: true, message: 'Введите пароль' },
            { min: 6, message: 'Минимум 6 символов' },
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          {title}
        </Button>
      </Form>
    </Card>
  );
}
