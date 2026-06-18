import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { StoreProvider } from "@/context/StoreContext";
import { ToastContainer } from "@/components/ui/Toast";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { NewsletterPopup } from "@/components/layout/NewsletterPopup";

export const metadata: Metadata = {
  title: "SDStore - Your Premium Ecommerce Store",
  description: "Shop the latest products at SDStore with fast delivery and secure checkout",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <StoreProvider>
            <ProgressBar />
            {children}
            <NewsletterPopup />
            <ToastContainer />
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}