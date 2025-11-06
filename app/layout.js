import "./globals.css";

export const metadata = {
  title: "Best Winter Jackets under ₹2000 | Myntra Picks",
  description:
    "Curated list of the best winter jackets under ₹2000 available on Myntra with quick filters, details, and direct shopping links.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
