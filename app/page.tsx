const pages = [
  {
    href: "/remont-akpp-minsk",
    title: "Ремонт АКПП",
    text: "Главная обзорная страница по автоматическим коробкам с картой, квизом и сравнением сервисов."
  },
  {
    href: "/remont-dsg-minsk",
    title: "Ремонт DSG",
    text: "Отдельная страница под DSG 6 и DSG 7 с фокусом на мехатроник, сцепление и VAG-специализацию."
  },
  {
    href: "/remont-variatora-minsk",
    title: "Ремонт вариатора",
    text: "Страница по CVT с упором на капремонт вариатора, гарантию, рассрочку и эвакуатор."
  },
  {
    href: "/remont-mkpp-minsk",
    title: "Ремонт МКПП",
    text: "Обзор сервисов по механической коробке с понятным прайсом по операциям и бюджетным входом."
  }
];

export default function HomePage() {
  return (
    <main className="container-shell py-16">
      <div className="surface p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
          Редакционный сервис выбора
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Обзоры сервисов по ремонту трансмиссий в Минске
        </h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {pages.map((page) => (
            <a key={page.href} href={page.href} className="surface block p-5 hover:border-sky-200">
              <h2 className="text-xl font-semibold text-slate-900">{page.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{page.text}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
