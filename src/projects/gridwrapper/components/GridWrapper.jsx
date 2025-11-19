import styles from "./GridWrapper.module.css";
function GridWrapper() {
  return (
    <div className={styles.GridWrapper}>
      <div style={{ border: "1px dashed green", display: "grid", gap: "5rem" }}>
        <p>flex</p>
        <p>flex</p>
        <p>flex</p>
      </div>
      <div style={{ border: "1px dashed blue" }}>
        <p>grid</p>
        <p>grid</p>
        <p>grid</p>
      </div>
    </div>
  );
}

export default GridWrapper;
