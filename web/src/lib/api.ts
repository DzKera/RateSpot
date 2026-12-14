import axios from 'axios';
import type { FormInstance } from 'antd';

export const API = process.env.NEXT_PUBLIC_API ?? 'http://localhost:8000/api';
export const api = axios.create({ baseURL: API, withCredentials: true });
export const img = (file: string) => `${API}/uploads/${file}`;

export function showErrors(form: FormInstance, e: any, fallback: string) {
  const res = e.response;
  const text = !res
    ? `Нет связи с сервером ${API}`
    : `Ошибка ${res.status}: ${[res.data?.message].flat().join(', ')}`;
  const errors: Record<string, string> = res?.data?.errors ?? { [fallback]: text };

  form.setFields(Object.entries(errors).map(([name, msg]) => ({ name, errors: [msg] })));
}
