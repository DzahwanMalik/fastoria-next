import type { Metadata } from "next";

import "./globals.css";

const description =
  'Tarbiyatul Huda Education Festival Art and Sport real action adalah ajang perlombaan rangka dalam memperingati hari jadi Pondok Pesantren Tarbiyatul Huda ke-45 Tahun, untuk yang ke 4 kalinya kita mengadakan kembali sebuah kegiatan lomba yang kami beri nama "THE FASTORIA" Lomba ini diadakan dengan tujuan utama untuk mempererat tali silaturahmi antara berbagai sekolah di wilayah Jabodetabek, Sukabumi dan Banten';

const iconUrl =
  "https://xhptzjvzqvosfmaklqgx.supabase.co/storage/v1/object/public/media/event-settings/3823e8f2-33de-4439-bc08-116a0242360a.png";

export const metadata: Metadata = {
  metadataBase: new URL("https://fastoria.tarhud.site"),
  title: "THE FASTORIA 2027",
  description,
  openGraph: {
    title: "THE FASTORIA 2027",
    description,
    url: "https://fastoria.tarhud.site",
    images: [iconUrl],
    type: "website",
  },
  icons: {
    icon: iconUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
