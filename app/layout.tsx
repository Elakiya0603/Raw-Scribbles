import "./globals.css";
import Header from "./header";
import {UserProvider} from "./userContext"

export const metadata = {
  title: "Raw Scribbles",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
        <Header />
        <main>{children}</main>
        </UserProvider>
      </body>
    </html>
  );
}
