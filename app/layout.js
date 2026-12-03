import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Toast } from "@/components/ui";

export const metadata = {
  title: "KARIRKU – Lowongan Kerja dan Karier Mahasiswa",
  description: "Prototype aplikasi informasi lowongan kerja, magang, dan panduan karier untuk mahasiswa.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D72B8",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <StoreProvider>
          <div className="stage">
            <div className="phone">
              {children}
              <Toast />
            </div>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
