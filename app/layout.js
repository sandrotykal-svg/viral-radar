
import "./globals.css";

export const metadata = {
  title: "Viral Radar",
  description: "AI content engine for creators"
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
