import { Section } from "@/components/section";

const items = [
  {
    title: "Если нужен самый бюджетный вариант",
    text: "Сначала смотрите АКПП Профи и АвтоФормат Транс: у них ниже стартовый порог, но часть удобств придется докупать или уточнять отдельно."
  },
  {
    title: "Если нужен сервис с эвакуатором",
    text: "БелАКПП, ТрансМастер Минск, DriveBox Service и CityGear выглядят практичнее, когда машина уже не едет и важен быстрый старт."
  },
  {
    title: "Если важна узкая специализация",
    text: "Для DSG и вариатора логичнее начать с GearHouse, а затем сравнить с БелАКПП как более широким по профилю вариантом."
  },
  {
    title: "Если важно несколько точек",
    text: "БелАКПП выигрывает за счет трех адресов: это удобно, если вы хотите сократить плечо до сервиса или выбрать точку ближе к работе."
  },
  {
    title: "Если нужен быстрый старт без лишних звонков",
    text: "ТрансМастер Минск и DriveBox Service выглядят удобнее по графику и понятности сценария обращения."
  }
];

export function RecommendationSummary() {
  return (
    <Section
      id="recommendation-summary"
      eyebrow="Итог"
      title="Какой сервис выбрать под ваш сценарий"
      description="Короткая редакционная выжимка, если нет времени читать все карточки целиком."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="surface p-5">
            <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
