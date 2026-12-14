import { Onest, Unbounded } from 'next/font/google';
import Providers from '../provider/provider';
import Header from '../components/Header';
import './style/global.css';

const body = Onest({ subsets: ['cyrillic', 'latin'], variable: '--body' });
const display = Unbounded({ subsets: ['cyrillic', 'latin'], variable: '--display' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${body.variable} ${display.variable}`}>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
