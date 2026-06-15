export default function Card({ children, className = "" }) {
  return <section className={`rounded-lg border border-line bg-white shadow-soft ${className}`}>{children}</section>;
}
