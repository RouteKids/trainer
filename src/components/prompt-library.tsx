"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { prompts } from "@/lib/content";
import { CopyButton } from "./copy-button";

export function PromptLibrary() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return prompts;
    return prompts.filter((prompt) =>
      [prompt.title, prompt.text, prompt.moduleTitle, prompt.lessonTitle]
        .join(" ")
        .toLowerCase()
        .includes(value),
    );
  }, [query]);

  return (
    <>
      <p className="eyebrow">Справочник</p>
      <h1>Все промпты</h1>
      <p className="lead">
        {prompts.length} формулировок из курса. Найдите по слову, скопируйте и
        подставьте свои значения вместо текста в угловых скобках.
      </p>

      <div className="toolbar">
        <label className="search">
          <span aria-hidden="true">🔍</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Например: обещания, шаблон, остаток бюджета"
            aria-label="Поиск по промптам"
          />
        </label>
        <span className="muted" style={{ fontSize: 14 }}>
          Найдено: {filtered.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty">
          Ничего не нашлось. Попробуйте другое слово — например, «Confluence»,
          «календарь» или «табель».
        </div>
      ) : (
        filtered.map((prompt) => (
          <div className="prompt-item" key={prompt.id}>
            <div className="prompt-item-head">
              <div>
                <h3>{prompt.title}</h3>
                <div className="muted">
                  {prompt.moduleTitle} ·{" "}
                  <Link href={`/lesson/${prompt.lessonId}`} style={{ color: "var(--blue-dark)" }}>
                    {prompt.lessonTitle}
                  </Link>
                </div>
              </div>
              <CopyButton text={prompt.text} label="Скопировать промпт" />
            </div>
            <div className="prompt-card">
              <pre>{prompt.text}</pre>
            </div>
          </div>
        ))
      )}
    </>
  );
}
