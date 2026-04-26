export default function StatusPill({ icon: Icon, children }) {
  return (
    <div className="status-pill">
      {Icon ? <Icon size={17} strokeWidth={1.8} aria-hidden="true" /> : null}
      <span>{children}</span>
    </div>
  );
}
