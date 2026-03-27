import Link from "next/link";

export default function HomePage() {
  return (
    <main className="container-shell flex min-h-screen items-center justify-center py-16">
      <div className="surface max-w-2xl p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
          Редакционный сервис выбора
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Обзоры сервисов по ремонту трансмиссий в Минске
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Первая страница уже готова: сравнение сервисов по ремонту АКПП с картой,
          квизом, диапазонами цен и редакционными выводами.
        </p>
        <Link
          href="/remont-akpp-minsk"
          className="mt-6 inline-flex rounded-full bg-sky-700 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-800"
        >
          Открыть страницу ремонта АКПП
        </Link>
      </div>
    </main>
  );
}
