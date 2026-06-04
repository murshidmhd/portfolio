import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-mono",
  weight: ["400", "500"],
});


export const metadata: Metadata = {
  title: "Muhammed Murshid — Full-Stack Developer & SaaS Architect",
  description: "Software engineering portfolio of Muhammed Murshid. Specializing in multi-tenant SaaS architectures, WebSockets, Django, FastAPI, and Docker CD pipelines.",
  keywords: ["Muhammed Murshid", "SaaS Developer", "Full Stack Engineer", "Django REST", "FastAPI", "Docker", "AWS EC2"],
  openGraph: {
    title: "Muhammed Murshid — Full-Stack Developer & SaaS Architect",
    description: "Software engineering portfolio of Muhammed Murshid. Specializing in multi-tenant SaaS architectures and real-time systems.",
    url: "https://murshid.dev",
    siteName: "Muhammed Murshid Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Murshid — Full-Stack Developer & SaaS Architect",
    description: "Software engineering portfolio of Muhammed Murshid. Specializing in multi-tenant SaaS architectures and real-time systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        {children}

        {/* Dynamic script loading for EmailJS (Preserves original credentials) */}
        <Script 
          src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js" 
          strategy="beforeInteractive" 
        />
        <Script id="emailjs-init" strategy="afterInteractive">
          {`
            (function () {
                emailjs.init({
                    publicKey: "fII4zj0-nu90izmRV",
                });
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
