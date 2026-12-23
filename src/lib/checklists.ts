export type ChecklistItem = {
  id: string;
  text: string;
  hint?: string;
};

export type ChecklistGroup = {
  id: string;
  title: string;
  description: string;
  items: ChecklistItem[];
};

export const checklists: ChecklistGroup[] = [
  {
    id: "setup",
    title: "Установка: первый день",
    description:
      "Отметки сохраняются. Пройдите сверху вниз — это ваш рабочий путь до первой реальной задачи.",
    items: [
      { id: "setup-1", text: "Агент запускается командой o3 agent", hint: "Если нет — установите по внутренней инструкции" },
      { id: "setup-2", text: "Маркетплейс обновлён: /plugin marketplace update ozon" },
      { id: "setup-3", text: "Поставлены шесть плагинов: confluence, chatzone, calendar, texter, memory, notifications" },
      { id: "setup-4", text: "Выполнен /reload-plugins без ошибок", hint: "Если есть ошибка — /plugin, там причина" },
      { id: "setup-5", text: "В /mcp все серверы connected" },
      { id: "setup-6", text: "Создана рабочая папка ~/route-kids с подпапками" },
      { id: "setup-7", text: "Заполнен CLAUDE.md: проект, аудитории, герои, tone of voice, правила" },
      { id: "setup-8", text: "Агент попросил запомнить tone of voice" },
      { id: "setup-9", text: "Мастер-файл синхронизирован и лежит в данные/" },
      { id: "setup-10", text: "Построена карта мастер-файла и сохранена в проект" },
      { id: "setup-11", text: "Проверены режимы: обычный, подтверждения включены" },
      { id: "setup-12", text: "Создан файл дедлайны.md и, при желании, хук SessionStart" },
    ],
  },
  {
    id: "daily",
    title: "Ежедневная работа",
    description:
      "Не обязательно каждый день всё. Пункты — напоминание, что именно стоит делать через агента, а не руками.",
    items: [
      { id: "daily-1", text: "Утром: сводка на сегодня — встречи, сроки, обещания" },
      { id: "daily-2", text: "Новые тексты — сначала черновик через агента, потом правка" },
      { id: "daily-3", text: "Страницы Confluence заполняются по шаблону с «[уточнить]»" },
      { id: "daily-4", text: "Встречи создаются с проверкой пересечений и подтверждением" },
      { id: "daily-5", text: "Вечером: что не закрыто — перенесено в дедлайны.md" },
    ],
  },
  {
    id: "acceptance",
    title: "Приёмка: восемь проверок",
    description:
      "Каждый пункт — один запрос в сессии. Если не работает, смотрите /mcp и права, а не переустанавливайте плагины.",
    items: [
      { id: "acc-1", text: "Встречи на завтра: список с темами и временем" },
      { id: "acc-2", text: "Три свободных слота на 45 минут с коллегой" },
      { id: "acc-3", text: "Страница в Confluence найдена, показан план" },
      { id: "acc-4", text: "Страница заполнена по шаблону, есть «[уточнить]»" },
      { id: "acc-5", text: "Обещания из канала за неделю — таблица со ссылками" },
      { id: "acc-6", text: "Ученики преподавателя — цифра с листом и строкой" },
      { id: "acc-7", text: "Расходы за месяц — таблица и проверка суммы" },
      { id: "acc-8", text: "Лендинг: структура и тексты таблицей" },
    ],
  },
  {
    id: "safety",
    title: "Безопасность",
    description:
      "Проверяйте себя, когда работаете с людьми, деньгами и публикациями.",
    items: [
      { id: "safe-1", text: "Публикации и встречи — только после подтверждения" },
      { id: "safe-2", text: "Персональные данные не уходят во внешние сервисы" },
      { id: "safe-3", text: "В рабочей папке нет паролей и ключей" },
      { id: "safe-4", text: "Доступ к SharePoint-папке ограничен нужной" },
      { id: "safe-5", text: "Auto-accept не оставлен включённым" },
    ],
  },
];

export const checklistTotals = checklists.reduce(
  (sum, group) => sum + group.items.length,
  0,
);
