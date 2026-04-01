import "./globals.css";

export const metadata = {
  title: "Christopher M. Downs — Resume",
  description: "Resume of Christopher M. Downs, Finance major at USF.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}