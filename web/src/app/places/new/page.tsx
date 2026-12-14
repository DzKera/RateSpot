'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, Checkbox, Form, Input, Upload } from 'antd';
import { api, showErrors } from '../../../lib/api';
import { useUser } from '../../../store/user.store';

export default function NewPlace() {
  const [form] = Form.useForm();
  const router = useRouter();
  const { user, ready } = useUser();

  useEffect(() => {
    if (ready && !user) router.replace('/login');
  }, [ready, user, router]);
  if (!user) return null;

  const submit = async (v: any) => {
    const data = new FormData();
    data.append('title', v.title);
    data.append('description', v.description);
    data.append('consent', String(v.consent));
    data.append('image', v.image[0].originFileObj);

    try {
      await api.post('/places', data);
      router.push('/');
    } catch (e) {
      showErrors(form, e, 'image');
    }
  };
  
  const need = (message: string) => [{ required: true, whitespace: true, message }];

  return (
    <Card title="Новое заведение" style={{ maxWidth: 560, margin: '0 auto' }}>
      <Form form={form} layout="vertical" onFinish={submit}>
        <Form.Item name="title" label="Название" rules={need('Введите название')}>
          <Input maxLength={255} />
        </Form.Item>
        <Form.Item name="description" label="Описание" rules={need('Введите описание')}>
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          name="image"
          label="Главное фото"
          valuePropName="fileList"
          getValueFromEvent={(e) => e.fileList}
          rules={[{ required: true, message: 'Добавьте фото' }]}
        >
          <Upload
            beforeUpload={() => false}
            maxCount={1}
            accept="image/jpeg,image/png,image/webp"
            listType="picture"
          >
            <Button>Выбрать файл</Button>
          </Upload>
        </Form.Item>
        <p>Условия: публикуйте только свои или разрешённые фото и честные сведения.</p>
        <Form.Item
          name="consent"
          valuePropName="checked"
          rules={[
            {
              validator: (_, v) =>
                v ? Promise.resolve() : Promise.reject(new Error('Примите условия')),
            },
          ]}
        >
          <Checkbox>Я согласен с условиями размещения</Checkbox>
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Добавить заведение
        </Button>
      </Form>
    </Card>
  );
}
