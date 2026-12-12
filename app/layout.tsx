import type { Metadata } from "next";
import { literata, atkinson, wordmark } from "./fonts";
import "./globals.css";
import { UserStateProvider } from "@/lib/hooks/useUserState";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Goteshwarai — NISM Mock Test Platform",
  description:
    "Ten NISM certification workbooks on two shelves. Practice over 4,300 audited mock questions across all 10 NISM modules.",
};

const themeInitScript = `
(function() {
  try {
    var raw = localStorage.getItem('goteshwarai_user_state_v2');
    if (raw) {
      var s = JSON.parse(raw);
      if (s.theme) document.documentElement.setAttribute('data-theme', s.theme);
      if (s.textSize) document.documentElement.setAttribute('data-text-size', s.textSize);
      if (s.spacing) document.documentElement.setAttribute('data-spacing', s.spacing);
    } else {
      document.documentElement.setAttribute('data-theme', 'paper');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'paper');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="paper"
      className={`${literata.variable} ${atkinson.variable} ${wordmark.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <UserStateProvider>
          <Navbar />
          {children}
        </UserStateProvider>
      </body>
    </html>
  );
}
