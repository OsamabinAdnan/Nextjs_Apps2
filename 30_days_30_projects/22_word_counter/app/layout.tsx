import type { Metadata } from "next";
import {Poppins, Roboto } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight:["100","200","300","400","500","600","700","800","900"],
});

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight:["100","200","300","400","500","600","700","800","900"],
});


export const metadata: Metadata = {
  title: "Word Counter",
  description: "Count the number of words in a text",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${roboto.variable} antialiased`}
      >   
        {children}
      </body>
    </html>
  );
}
