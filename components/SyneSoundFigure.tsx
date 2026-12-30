import Image from "next/image";
import type { ProjectSection } from "@/lib/projects";
import { ChordDiagram } from "./ChordDiagram";
import styles from "./SyneSoundFigure.module.css";

type Props = { kind: NonNullable<ProjectSection["illustration"]> | "sketch"; zh: boolean };
const media = "/media/synesound/";

function ZoomImage({ file, width, height, alt, zh }: {
  file: string; width: number; height: number; alt: string; zh: boolean;
}) {
  const id = "synesound-" + file.split(".")[0];
  const attrs = { src: media + file, width, height, alt };
  return (
    <>
      <button type="button" className={styles.zoom} popoverTarget={id}
        aria-label={(zh ? "放大图片 " : "Enlarge image · ") + alt}>
        <Image {...attrs} />
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M11 3h6v6M17 3l-6 6M9 17H3v-6m0 6 6-6"/>
        </svg>
      </button>
      <div popover="auto" id={id} className={styles.lightbox}>
        <button type="button" popoverTarget={id} popoverTargetAction="hide"
          aria-label={zh ? "关闭大图" : "Close enlarged image"}>
          <Image {...attrs} />
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </>
  );
}

export function SyneSoundFigure({ kind, zh }: Props) {
  if (kind === "sketch") return (
    <div className={styles.sketch}>
      <figure>
        <ZoomImage zh={zh} file="sketch.jpg" width={1536} height={2048}
          alt={zh ? "手绘草稿中的和弦、节奏和圆点连线" : "Notebook sketch of the chord controls, rhythm and connected circles"} />
        <figcaption>{zh ? "手绘草稿" : "Notebook sketch"}</figcaption>
      </figure>
      <figure>
        <ZoomImage zh={zh} file="canvas.png" width={2048} height={1171}
          alt={zh ? "左侧选色，中间排布音符，右侧预览" : "Palette on the left, four notes on the canvas and a musical preview on the right"} />
        <figcaption>{zh ? "原型界面 · 配色、编排、预览" : "Working prototype · Palette, canvas and preview"}</figcaption>
      </figure>
    </div>
  );

  if (kind === "chord") return (
    <div className={styles.mix}>
      <figure>
        <ZoomImage zh={zh} file="palette.png" width={956} height={426}
          alt={zh ? "C 大调调色板，七个色块分别标有 C 到 B" : "Seven labeled notes in the C major palette"} />
        <figcaption>{zh ? "原型中的 C 大调调色板" : "C major palette in the prototype"}</figcaption>
      </figure>
      <ChordDiagram zh={zh} />
    </div>
  );

  if (kind === "generation") {
    const steps = zh ? [
      ["画布", "颜色、调式、风格、乐器"],
      ["GPT-4", "把参数写成音乐描述"],
      ["MusicGen", "根据描述生成音频"],
    ] : [
      ["Canvas", "Colors, mode, style and instrument"],
      ["GPT-4", "Describes the music in words"],
      ["MusicGen", "Renders the audio clip"],
    ];
    return (
      <div className={styles.pipeline}>
        <figure>
          <ZoomImage zh={zh} file="connections.png" width={1204} height={1346}
            alt={zh ? "不同色彩的音符用箭头连接" : "Arrows linking four colored circles on the canvas"} />
          <figcaption>{zh ? "画布上的连线" : "Connected notes"}</figcaption>
        </figure>
        <ol>
          {steps.map(([name, caption]) => (
            <li key={name}><strong>{name}</strong><span>{caption}</span></li>
          ))}
        </ol>
        <figure>
          <ZoomImage zh={zh} file="progress.png" width={896} height={1236}
            alt={zh ? "生成面板逐步显示颜色分析、音乐参数映射和音频生成" : "Progress panel showing color analysis, parameter mapping and audio generation"} />
          <figcaption>{zh ? "生成进度" : "Generation progress"}</figcaption>
        </figure>
      </div>
    );
  }

  return (
    <figure className={styles.pilot}>
      <div className={styles.roles}>
        <div>
          <svg viewBox="0 0 180 110" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
            <rect x="23" y="10" rx="6" width="134" height="84" />
            <path d="M10 94h160l-7 7H17Z"/><path d="m52 63 37-30 37 28" opacity=".5"/>
            <g stroke="none"><circle cx="52" cy="63" r="11" fill="#ff6b6b"/><circle cx="89" cy="33" r="11" fill="#ffc939"/><circle cx="126" cy="61" r="11" fill="#2ab5ac"/></g>
          </svg>
          <strong>{zh ? "创作者" : "Creator"}</strong>
          <span>{zh ? "用 30–60 秒完成构图" : "Compose for 30–60 seconds"}</span>
        </div>
        <div>
          <svg viewBox="0 0 180 110" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 55h16m129 0h29m-9-8 9 8-9 8" opacity=".65"/>
            {[9,21,14,34,60,26,17,40,78,46,22,32,52,23,12,18,8].map((h,i) => (
              <path key={i} d={`M${23+i*7.2} ${55-h/2}v${h}`} stroke={i<6?"#ed7463":i<11?"#e8ad22":"#2ab5ac"} strokeWidth="4" strokeLinecap="round"/>
            ))}
          </svg>
          <strong>{zh ? "只传递音频" : "Audio only"}</strong>
          <span>{zh ? "不展示画布" : "Canvas hidden"}</span>
        </div>
        <div>
          <svg viewBox="0 0 180 110" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M43 72V55a47 47 0 0 1 94 0v17M50 58v-3a40 40 0 0 1 80 0v3"/>
            <rect x="37" y="59" width="25" height="39" rx="10" transform="rotate(-12 50 79)" fill="#2ab5ac"/>
            <rect x="118" y="59" width="25" height="39" rx="10" transform="rotate(12 130 79)" fill="#2ab5ac"/>
            <path d="M75 69v9m7-15v20m8-26v32m8-26v20m7-14v9" strokeWidth="3"/>
          </svg>
          <strong>{zh ? "听众" : "Listener"}</strong>
          <span>{zh ? "戴耳机，最多听两遍" : "Listen up to twice on headphones"}</span>
        </div>
      </div>
      <figcaption>{zh ? "分别记录情绪标签、愉悦度和唤醒度，再比较两份答案。" : "Compare independent ratings of mood, pleasantness and energy."}</figcaption>
    </figure>
  );
}
