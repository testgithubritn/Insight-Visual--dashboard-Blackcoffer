import "./globals.css";

export const metadata = {
  title: "Insight Visualizer",
  description: "Explore global insights by sector, region, topic and time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
