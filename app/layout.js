import { Geist_Mono, Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { Providers } from "@/redux/provider/Providers";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const metadata = {
  title: "JusB | No Algorithms. Just People.",
  description:
    "Pay-per-view independent film. Share any film with your unique link and earn 30% of every sale you generate. No Algorithms. Just People.",
  keywords: [
    "JusB",
    "pay-per-view film",
    "independent film",
    "social distribution",
    "share films",
    "earn money with movies",
    "film marketplace",
    "watch movies online",
    "online movie streaming",
  ],
  authors: [{ name: "JusB" }],
  creator: "JusB",
  publisher: "JusB",
  openGraph: {
    title: "JusB | No Algorithms. Just People.",
    description:
      "Pay-per-view independent film. Share any film with your unique link and earn 30% of every sale you generate. No Algorithms. Just People.",
    url: "https://jusb.io",
    siteName: "JusB.",
    images: [
      {
        url: "https://beta.jusb.io/new-logo.png",
        width: 1200,
        height: 630,
        alt: "JusB | No Algorithms. Just People.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JusB | No Algorithms. Just People.",
    description:
      "Pay-per-view independent film. Share any film with your unique link and earn 30% of every sale you generate. No Algorithms. Just People.",
    images: ["https://beta.jusb.io/new-logo.png"],
    creator: "@jusbfilms",
  },
  metadataBase: new URL("https://beta.jusb.io"),
  robots: {
    index: true,
    follow: true,
    nocache: true,
  },
  alternates: {
    canonical: "https://jusb.io",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <main className={`${roboto.variable} ${geistMono.variable}`}>
          <Providers>
            {children}
            <Toaster
              richColors
              closeButton
              position="top-center"
              duration={4000}
              expand={false}
              visibleToasts={5}
              // toastOptions={{
              //   style: {
              //     background: "white",
              //     color: "black",
              //     border: "1px solid #e5e5e5",
              //   },
              //   className: "my-toast",
              //   descriptionClassName: "my-toast-description",
              // }}
            />
          </Providers>
        </main>
      </body>
    </html>
  );
}
