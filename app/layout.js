import './globals.css';
import StoreProvider from '@/components/StoreProvider';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  title: 'LOOP — pre-loved better days',
  description:
    'LOOP is a pre-loved fashion marketplace: thrift drops, vintage bags, caps, jewelry, shades and belts in EGP.',
  themeColor: '#E8DFFE',
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={`${basePath}/fonts/fonts.css`} />
      </head>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
