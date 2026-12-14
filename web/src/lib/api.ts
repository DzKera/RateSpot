import axios from 'axios';
import type { FormInstance } from 'antd';

export const API = process.env.API;
export const api = axios.create({ baseURL: API, withCredentials: true });
export const img = (file: string) => `${API}/uploads/${file}`;

export function showErrors(form: FormInstance, e: any, fallback: string) {

  const errors: Record<string, string> = e.response?.data?.errors ?? {
    [fallback]: e.response?.status === 413 ? 'Файл больше 5 МБ' : 'Не удалось отправить',
  };

  form.setFields(Object.entries(errors).map(([name, text]) => ({ name, errors: [text] })));
}
