import './globals.scss';
import Logo from '@/components/Logo';

export const metadata = {
  title: 'Dex-cast',
  description: 'A sleek, real-time weather app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}