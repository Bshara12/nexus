import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXUS GT-X1 — The Future Hypercar",
  description: "1200 HP. 0–100 in 1.8 sec.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{margin:0,padding:0,background:"#000",color:"#fff",fontFamily:"Inter,sans-serif"}}>
        {children}
      </body>
    </html>
  );
}
