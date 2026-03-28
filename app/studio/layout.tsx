/** Studio layout. Passes children through without the site shell. */

export const metadata = {
  title: "DeFlo & Co — Studio",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
