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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
