// src/app/page.tsx
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import ServicesStrip from "~/components/ServicesStrip";
import Steps from "~/components/Steps";
import HomeForm from "./HomeForm";

export const metadata = { title: "Я есть — свой человек в другом городе" };

export default async function HomePage() {
  const session = await auth();

  let defaults = {
    email: session?.user?.email ?? "",
    phone: "",
    name: "",
    city: "",
    organization: "",
    personType: "individual" as "individual" | "company",
  };

  if (session?.user?.id) {
  const u = await db.user.findUnique({
    where: { id: session.user.id },
    select: {
      phone: true,
      name: true,
      defaultCity: true,
      organization: true,
    },
  });

  defaults = {
    email: session.user.email ?? "",
    phone: u?.phone ?? "",
    name: u?.name ?? "",
    city: u?.defaultCity ?? "",
    organization: u?.organization ?? "",
    personType: u?.organization ? "company" : "individual",
  };
}

  return (
    <div className="space-y-12">
      {/* Заголовок страницы */}
      <section className="mx-auto max-w-6xl px-2">
        <h1 className="text-center text-3xl font-extrabold text-sky-700">
          Свой человек в каждом городе
        </h1>
      </section>

      {/* Форма */}
      <section className="mx-auto max-w-4xl">
        <HomeForm
          defaultEmail={defaults.email}
          defaultPhone={defaults.phone}
          defaultName={defaults.name}
          defaultCity={defaults.city}
          defaultOrganization={defaults.organization}
          defaultPersonType={defaults.personType}
        />
      </section>

      <section className="mx-auto max-w-4xl rounded-2xl bg-sky-50 p-5 text-slate-700" aria-label="О прототипе">
        <h2 className="font-semibold text-sky-800">Демонстрационный прототип</h2>
        <p className="mt-1 text-sm">
          Этот проект показывает, как заявка проходит от заполнения формы до
          проверки и смены статуса. Не вводите реальные контакты и не проводите оплату.
        </p>
      </section>

      {/* Как это работает */}
      <section className="space-y-4">
        <div className="mx-auto max-w-5xl">
          <Steps />
        </div>
      </section>

      {/* Полоса услуг */}
      <section className="space-y-4">
        <h2 className="font-extrabold text-center text-2xl text-sky-700">
          Примеры категорий заявок
        </h2>
        <ServicesStrip />
      </section>
    </div>
  );
}
