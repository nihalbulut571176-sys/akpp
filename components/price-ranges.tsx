import { Section } from "@/components/section";

const items = [
  {
    title: "Диагностика",
    price: "обычно 80-180 BYN",
    text: "Если проблема еще не подтверждена, именно с диагностики чаще всего и начинается реальный бюджет."
  },
  {
    title: "Частичный ремонт",
    price: "чаще 700-1 500 BYN",
    text: "Сюда обычно попадают локальные работы по гидроблоку, соленоидам, уплотнениям и сопутствующим узлам."
  },
  {
    title: "Капремонт",
    price: "обычно 1 800-4 500+ BYN",
    text: "Разброс зависит от модели коробки, наличия донорских деталей, состояния гидротрансформатора и объема дефектовки."
  }
];

export function PriceRanges() {
  return (
    <Section
      id="prices"
      eyebrow="Цены"
      title="Какие диапазоны цен чаще встречаются по рынку"
      description="Это не фиксированный прайс. По рынку итоговая сумма обычно зависит от модели коробки, объема дефектовки, доступности деталей и того, нужен ли снятие/установка агрегата."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="surface p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
              {item.title}
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{item.price}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </article>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-slate-500">
        Точную цену чаще называют после диагностики и разборки, поэтому стартовый
        оффер лучше воспринимать как ориентир, а не как гарантию финального чека.
      </p>
    </Section>
  );
}
