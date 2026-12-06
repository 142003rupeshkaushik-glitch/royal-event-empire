/** Re-mounts per navigation to give each route a soft, CSS-only fade-in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
