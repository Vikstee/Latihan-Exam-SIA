import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SAP AC010 Exam Studio — Interactive Practice & Simulation",
  description:
    "Platform latihan ujian SAP AC010 interaktif berisi 64 soal terverifikasi Batch 1 & Batch 2 lengkap dengan mode latihan, simulasi ujian, pembahasan, dan highlight jawaban.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "SAP AC010",
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6C4CE6" },
    { media: "(prefers-color-scheme: dark)", color: "#141126" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('sap_ac010_theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[var(--app-bg)] text-[var(--text-primary)] selection:bg-[#6C4CE6]/20 selection:text-[#5B3BD6]">
        {children}
      </body>
    </html>
  );
}
