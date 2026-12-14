'use client';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider, theme } from 'antd';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorPrimary: '#FFB169',
            colorTextLightSolid: '#1F1530',
            colorBgContainer: '#2C2040',
            borderRadius: 14,
            fontFamily: 'var(--body)',
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}
