import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Projects by Khanh N. Trinh: diver detection in 3D sonar, a fruit-fly neural controller, and a Vietnamese–English language tagger.",
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
