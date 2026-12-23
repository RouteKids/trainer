"use client";

import { checklists } from "@/lib/checklists";
import { useProgress } from "@/lib/progress";

export function ChecklistBoard() {
  const { ready, isChecklistDone, toggleChecklist, reset } = useProgress();

  const allItems = checklists.flatMap((group) => group.items);
  const doneAll = allItems.filter((item) => ready && isChecklistDone(item.id)).length;
  const percent = allItems.length ? Math.round((doneAll / allItems.length) * 100) : 0;

  return (
    <>
      <p className="eyebrow">Справочник</p>
      <h1>Чек-листы</h1>
      <p className="lead">
        Установка, ежедневная работа, приёмка и безопасность. Отметки сохраняются
        в браузере, как и прогресс уроков.
      </p>

      <div className="card" style={{ padding: 20, margin: "22px 0", display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 240px" }}>
          <div className="sidebar-progress-row">
            <span>Отмечено по всем спискам</span>
            <b>
              {ready ? `${doneAll}/${allItems.length}` : "—"}
            </b>
          </div>
          <div className="bar" aria-hidden="true" style={{ marginTop: 10 }}>
            <span style={{ width: `${percent}%` }} />
          </div>
        </div>
        <button
          type="button"
          className="button secondary small"
          onClick={() => {
            const confirmed = window.confirm(
              "Сбросить весь прогресс: уроки, практику, вопросы и чек-листы? Действие необратимо.",
            );
            if (confirmed) reset();
          }}
        >
          Сбросить прогресс
        </button>
      </div>

      {checklists.map((group) => {
        const done = group.items.filter((item) => ready && isChecklistDone(item.id)).length;
        return (
          <section className="checklist-group" key={group.id}>
            <h2>{group.title}</h2>
            <p className="muted" style={{ marginTop: 0 }}>
              {group.description}
            </p>
            <div className="pill" style={{ marginBottom: 14 }}>
              {done} из {group.items.length}
            </div>
            <ul className="check-list">
              {group.items.map((item) => {
                const on = ready && isChecklistDone(item.id);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`check-item${on ? " on" : ""}`}
                      aria-pressed={on}
                      onClick={() => toggleChecklist(item.id)}
                    >
                      <span className="check-box" aria-hidden="true">
                        ✓
                      </span>
                      <span className="check-text">
                        {item.text}
                        {item.hint ? (
                          <span
                            className="muted"
                            style={{ display: "block", fontSize: 13, marginTop: 2 }}
                          >
                            {item.hint}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <p className="muted" style={{ fontSize: 13.5 }}>
        Сброс затрагивает и уроки: одно состояние на всё пособие.
      </p>
    </>
  );
}
