import Link from "next/link";

type FooterNoteProps = {
  updatedAt: string;
};

export function FooterNote({ updatedAt }: FooterNoteProps) {
  return (
    <footer className="border-t border-white/60 pb-24 pt-10 md:pb-10">
      <div className="container-shell">
        <div className="surface p-6">
          <p className="text-sm text-slate-600">Обновлено: {updatedAt}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Телефоны на сайте могут быть подменными для учета обращений. Внутренние номера хранятся в data layer и не выводятся на страницу.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-sky-700">
            <Link href="/remont-akpp-minsk" className="hover:text-sky-900">
              Ремонт АКПП
            </Link>
            <Link href="/remont-dsg-minsk" className="hover:text-sky-900">
              Ремонт DSG
            </Link>
            <Link href="/remont-variatora-minsk" className="hover:text-sky-900">
              Ремонт вариатора
            </Link>
            <Link href="/remont-mkpp-minsk" className="hover:text-sky-900">
              Ремонт МКПП
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
