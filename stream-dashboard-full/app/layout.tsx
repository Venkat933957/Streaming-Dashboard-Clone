import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'Stream Dashboard',
  description: 'Mini streaming dashboard — Next 14 + TS + Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="bg-neutral-900 min-h-screen text-white">{children}</main>
      </body>
    </html>
  );
}
