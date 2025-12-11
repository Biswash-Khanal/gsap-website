import { Metadata } from "next";
import "./globals.css";

import React, { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export const metadata: Metadata = {
  title: "GSAP course",

  description:
    "This is a nextjs application used to mimic the video by javascript mastery on gsap ",
};

const layout = ({ children }: Props) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default layout;
