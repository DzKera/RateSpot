'use client';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, theme } from 'antd';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: '#BD6347',
            colorText: '#262521',
            colorBgContainer: '#FFFFFF',
            borderRadius: 10,
            fontFamily: 'var(--body)',
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}
