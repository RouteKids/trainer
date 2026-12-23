import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="eyebrow">404</p>
      <h1>Такой страницы нет</h1>
      <p className="lead">
        Возможно, ссылка устарела. Вернитесь на главную — там весь курс и справочник.
      </p>
      <div className="hero-actions">
        <Link className="button" href="/">
          На главную
        </Link>
        <Link className="button secondary" href="/prompts">
          Все промпты
        </Link>
      </div>
    </>
  );
}
