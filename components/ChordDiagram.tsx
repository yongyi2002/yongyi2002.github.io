import styles from "./ChordDiagram.module.css";

export function ChordDiagram({ zh }: { zh: boolean }) {
  const notes = ["C", "E", "G"];
  return (
    <fieldset className={styles.demo}>
      <legend className="sr-only">{zh ? "比较同一组音的两种排法" : "Compare two ways to group three notes"}</legend>
      <div className={styles.controls}>
        <label>
          <input type="radio" name="note-layout" value="chord" defaultChecked />
          {zh ? "放在同一个圆里" : "One circle"}
        </label>
        <label>
          <input type="radio" name="note-layout" value="sequence" />
          {zh ? "连接三个圆" : "Three connected circles"}
        </label>
      </div>
      <div className={styles.stage} aria-hidden="true">
        <svg viewBox="0 0 620 166" fill="none">
          <g className={styles.arrows} stroke="#aaaeb6" strokeWidth="2">
            <path d="M158 83H244m-10-8 10 8-10 8M376 83H462m-10-8 10 8-10 8" />
          </g>
          <circle cx="310" cy="83" r="69" fill="#c4af78" opacity=".24" className={styles.halo} />
          {notes.map((note, n) => (
            <g key={note} className={styles.note}>
              <circle cx="310" cy="83" r="49" fill={["#FF6B6B","#FFD93D","#4ECDC4"][n]} />
              <text x="310" y="92" fontSize="27" fontWeight="600" textAnchor="middle" fill="#151515">{note}</text>
            </g>
          ))}
        </svg>
      </div>
      <div aria-live="polite" className={styles.result}>
        <span className={styles.together}>{zh ? "C、E、G 同时出现，组成 C 大三和弦。" : "C, E and G together form a C major chord."}</span>
        <span className={styles.apart}>{zh ? "C → E → G，箭头表示三个音的先后顺序。" : "C → E → G. The arrows set the order of the three notes."}</span>
      </div>
    </fieldset>
  );
}
