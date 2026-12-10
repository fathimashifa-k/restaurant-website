import './globals.css';

export const metadata = {
  title: 'Foodie Restaurant System',
  description: 'Full-stack Bistro & POS System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}