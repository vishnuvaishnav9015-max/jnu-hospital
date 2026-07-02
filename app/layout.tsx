import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export const metadata: Metadata = {
  title: "JNU Hospital, Jaipur | Multi-Speciality Healthcare",
  description:
    "JNU Hospital, Jaipur — premium multi-speciality hospital offering advanced cardiology, neurology, oncology, orthopedics and emergency care with expert doctors.",
  metadataBase: new URL("https://www.jnuhospital.in"),
  openGraph: {
    title: "JNU Hospital, Jaipur",
    description:
      "Advanced multi-speciality healthcare with world-class doctors in Jaipur.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
