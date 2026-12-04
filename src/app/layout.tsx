import type { Metadata } from "next";
import { Rozha_One, Mukta, Kalam } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import LandingNavbar from "../components/navbar/LandingNavbar";
import { WebProvider } from "../context-api/WebContext";
import PopUpForm from "../components/pop-up/PopUpForm";
import ImagePopup from "../components/pop-up/ImagePopup";
import { contact } from "../utils/constent";
import Call from "../components/ContactButton/Call";
import Whatsapp from "../components/ContactButton/WhatsApp";

const rozha = Rozha_One({
  variable: "--font-rozha",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const kalam = Kalam({
  variable: "--font-kalam",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Destinn Dhela | Jim Corbett",
  description:
    "Leave the city behind. Let the forest set the pace. A boutique luxury escape on Destinn Dhela Road, Jim Corbett.",
  icons: {
    icon: [
      { url: "/favicon_io/favicon.ico" },
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: ["/favicon_io/favicon.ico"],
    apple: [
      {
        url: "/favicon_io/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/favicon_io/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${mukta.variable} ${kalam.variable} antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="h6gI6z_cFXceQKKOKKO4Yua9hWo0fvyY799yW3UQp20"
        />
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M63FLTC7"
        ></script>
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`}
        </Script>
        {/* <!-- Google tag (gtag.js) --> */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-E776ESD01S"
        ></script>
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-E776ESD01S');`}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col font-sans text-[#131C15]">
        <WebProvider>
          <LandingNavbar />
          {children}
          <PopUpForm />
          <ImagePopup />

          <Whatsapp whatsAppNumber={contact.phone} />
          <Call callNumber={contact.phone} />
        </WebProvider>
      </body>

      {/* Eazbot (Next.js, e.g. in app/layout.jsx) */}
      <Script id="eazbot-config" strategy="afterInteractive">
        {`
    window.eazbotConfig = {
      ndid: "3b9308d4-6148-4635-a2da-f8c041a7edd6",
      hid: "56495434",
    };
  `}
      </Script>
      <Script
        src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js"
        strategy="afterInteractive"
      />
    </html>
  );
}
