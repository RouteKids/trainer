"use client";

import type { Block, CalloutTone } from "@/lib/types";
import { useOs } from "@/lib/os";
import { CopyButton } from "./copy-button";

const calloutArt: Record<CalloutTone, { src: string; alt: string; fallback: string }> = {
  important: { src: "/badges/important_blue.svg", alt: "", fallback: "!" },
  warning: { src: "/badges/warning_badge.svg", alt: "", fallback: "!" },
  remember: { src: "/badges/remember_red.svg", alt: "", fallback: "★" },
  wow: { src: "/badges/wow_green.svg", alt: "", fallback: "✓" },
};

const calloutDefaultTitle: Record<CalloutTone, string> = {
  important: "Важно",
  warning: "Осторожно",
  remember: "Запомните",
  wow: "Вот это да",
};

function OsBlocks({ block }: { block: Extract<Block, { kind: "os" }> }) {
  const { os } = useOs();
  const blocks = os === "win" ? block.win : block.mac;

  return (
    <>
      <div className="os-note">
        Показано для {os === "win" ? "Windows" : "macOS"}
      </div>
      {blocks.map((item, index) => (
        <BlockView key={index} block={item} />
      ))}
    </>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <p>{block.text}</p>
        </div>
      );

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <Tag className={block.ordered ? "bullets" : "bullets"}>
            {block.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </Tag>
        </div>
      );
    }

    case "steps":
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <ol className="steps">
            {block.items.map((item, index) => (
              <li key={index}>
                <b>{item.title}</b>
                {item.text}
              </li>
            ))}
          </ol>
        </div>
      );

    case "prompt":
      return (
        <div className="block">
          <div className="prompt-card">
            <div className="prompt-card-head">
              <span>{block.title ?? "Промпт"}</span>
              <CopyButton text={block.text} />
            </div>
            <pre>{block.text}</pre>
          </div>
        </div>
      );

    case "callout": {
      const art = calloutArt[block.tone];
      return (
        <div className={`block callout ${block.tone}`}>
          <img src={art.src} alt={art.alt} aria-hidden="true" />
          <div>
            <div className="callout-title">{block.title ?? calloutDefaultTitle[block.tone]}</div>
            <p>{block.text}</p>
          </div>
        </div>
      );
    }

    case "compare":
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <div className="compare">
            <div className="good">
              <span className="label">Так</span>
              {block.good}
            </div>
            <div className="bad">
              <span className="label">Не так</span>
              {block.bad}
            </div>
          </div>
        </div>
      );

    case "table":
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  {block.head.map((cell, index) => (
                    <th key={index}>{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "code":
      return (
        <div className="block">
          {block.title ? <div className="block-title">{block.title}</div> : null}
          <div className="code-card">
            <pre>{block.text}</pre>
          </div>
        </div>
      );

    case "img":
      return (
        <figure className="block figure">
          <img src={block.src} alt={block.alt} />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );

    case "os":
      return <OsBlocks block={block} />;

    default:
      return null;
  }
}
