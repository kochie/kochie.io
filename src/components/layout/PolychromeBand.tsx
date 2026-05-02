export function PolychromeBand() {
  return (
    <div className="h-3 flex" aria-hidden="true">
      <span className="bg-(--color-signal)" style={{ flex: "0 0 42%" }} />
      <span className="bg-(--color-bg)" style={{ flex: "0 0 1.2%" }} />
      <span className="bg-(--color-patina)" style={{ flex: "0 0 22%" }} />
      <span className="bg-(--color-bg)" style={{ flex: "0 0 1.2%" }} />
      <span className="bg-(--color-text)" style={{ flex: 1 }} />
    </div>
  );
}
