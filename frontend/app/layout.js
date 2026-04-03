import "./globals.css";

export const metadata = {
  title: "Game AI Arena",
  description: "Cinematic AI game battle interface"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
