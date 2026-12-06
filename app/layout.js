import { Toaster } from "react-hot-toast";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: {
    default: "SocialServe | Social Development Events Platform",
    template: "%s | SocialServe",
  },
  description:
    "Create, join, and track social service events in your local community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className="h-full antialiased">
      <body className="flex min-h-screen flex-col bg-base-100 font-sans text-base-content">
        <Toaster position="top-center" />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
