import { motion } from "framer-motion";
import { ArrowRight, Building2, Landmark, Wheat, Factory, ShieldCheck, Globe2, BriefcaseBusiness, Scale, Mail, Phone, MapPin } from "lucide-react";
import { Card, CardContent } from "./components/ui/card"
import { Button } from "./components/ui/button"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const services = [
  { icon: Landmark, title: "Для Байтерек и институтов развития", text: "Проектная упаковка, legal architecture, due diligence, risk matrix, сопровождение финансирования и подготовка проектов к инвестиционной фазе." },
  { icon: Building2, title: "Для акиматов и СПК", text: "Региональный проектный офис: сопровождение инвесторов, предпринимателей, инфраструктурных и аграрных проектов." },
  { icon: Wheat, title: "Agro Desk", text: "Субсидии, АПК, переработка, кооперативы, земля, экспорт, ACC / Damu / СПК, защита фермеров." },
  { icon: Factory, title: "Infrastructure & EPC", text: "Дорожные, строительные, промышленные, коммунальные и инфраструктурные проекты. EPC, PPP, contract management." },
  { icon: Globe2, title: "AIFC / Investment Structuring", text: "Инвестиционные модели, AIFC / МФЦА, защита инвестиций, экспорт, международные контракты." },
  { icon: ShieldCheck, title: "Disputes & Risk Protection", text: "Судебная защита, претензионная работа, административные споры, защита бизнеса и проектов." },
];

const sectors = ["АПК и переработка", "Инфраструктура", "Промышленность", "Экспорт", "ESG и green economy", "МСБ", "ГЧП / PPP", "AIFC / МФЦА"];

export default function LawLabProjectPlatform() {
  return (
    <div className="min-h-screen bg-[#f7f5f0] text-neutral-900">
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-[#f7f5f0]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#5d1f25] text-white shadow-sm">
              <Scale size={22} />
            </div>
            <div>
              <div className="text-lg font-bold tracking-wide">LAW LAB</div>
              <div className="text-xs uppercase tracking-[0.25em] text-neutral-500">Legal · Strategy · Infrastructure</div>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-neutral-700 md:flex">
            <a href="#about" className="hover:text-[#5d1f25]">О нас</a>
            <a href="#services" className="hover:text-[#5d1f25]">Направления</a>
            <a href="#model" className="hover:text-[#5d1f25]">Модель</a>
            <a href="#contact" className="hover:text-[#5d1f25]">Контакты</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute right-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-[#5d1f25]/10 blur-3xl" />
        <div className="absolute bottom-[-14rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-emerald-900/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }} className="relative z-10">
            <div className="mb-6 inline-flex rounded-full border border-[#5d1f25]/20 bg-white/60 px-4 py-2 text-sm text-[#5d1f25] shadow-sm">
              Regional Project & Investment Support Platform
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
              Юридическая и проектная платформа для развития регионов
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-neutral-700">
              Law Lab сопровождает инвестиционные, инфраструктурные, аграрные и ESG-проекты: от идеи, структуры и документов — до финансирования, реализации и защиты.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button className="rounded-2xl bg-[#5d1f25] px-7 py-6 text-base hover:bg-[#4a191e]">
                Обсудить проект <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button variant="outline" className="rounded-2xl border-neutral-300 px-7 py-6 text-base">
                Скачать презентацию
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative z-10">
            <Card className="rounded-[2rem] border-neutral-200 bg-white/75 shadow-xl backdrop-blur">
              <CardContent className="p-8">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <div className="text-sm uppercase tracking-[0.25em] text-neutral-500">Focus 2024–2033</div>
                    <h2 className="mt-2 text-3xl font-semibold">Ниши Law Lab</h2>
                  </div>
                  <BriefcaseBusiness className="text-[#5d1f25]" size={32} />
                </div>
                <div className="space-y-4">
                  {["Project structuring", "Agro & regional development", "Infrastructure / EPC / PPP", "ESG & green projects", "MSME ecosystem support"].map((item, i) => (
                    <div key={item} className="flex items-center justify-between rounded-2xl border border-neutral-100 bg-[#f7f5f0] p-4">
                      <span className="font-medium">{item}</span>
                      <span className="rounded-full bg-[#5d1f25]/10 px-3 py-1 text-sm text-[#5d1f25]">0{i + 1}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#5d1f25]">О платформе</p>
            <h2 className="mt-4 text-4xl font-semibold">Не просто юристы. Партнеры по запуску проектов.</h2>
          </div>
          <div className="lg:col-span-2">
            <p className="text-xl leading-9 text-neutral-700">
              Law Lab помогает государственным органам, институтам развития, СПК, ассоциациям, инвесторам и бизнесу создавать юридически устойчивые и финансируемые проекты. Мы соединяем право, стратегию, инвестиционную упаковку и защиту интересов.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#5d1f25]">Направления</p>
            <h2 className="mt-4 text-4xl font-semibold">Комплексная поддержка проектов</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.title} className="rounded-[1.5rem] border-neutral-200 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <CardContent className="p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5d1f25]/10 text-[#5d1f25]">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-semibold">{s.title}</h3>
                    <p className="mt-3 leading-7 text-neutral-600">{s.text}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="model" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#5d1f25]">Модель работы</p>
            <h2 className="mt-4 text-4xl font-semibold">Regional Project Office</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-700">
              Мы предлагаем формат проектного офиса, который сопровождает инициаторов проектов, готовит документацию, снижает юридические риски, помогает пройти финансирование и обеспечивает защиту проекта на всех этапах.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              "Диагностика проекта",
              "Структура финансирования",
              "Договорная архитектура",
              "Risk matrix",
              "Сопровождение переговоров",
              "Защита и dispute management",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
                <div className="text-lg font-semibold">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#5d1f25] py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/70">Приоритетные сектора</p>
          <h2 className="mt-4 text-4xl font-semibold">Где Law Lab создает ценность</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {sectors.map((s) => (
              <div key={s} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <Card className="rounded-[2rem] border-neutral-200 bg-white shadow-lg">
          <CardContent className="grid grid-cols-1 gap-10 p-8 lg:grid-cols-2 lg:p-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#5d1f25]">Контакты</p>
              <h2 className="mt-4 text-4xl font-semibold">Обсудим проект?</h2>
              <p className="mt-5 text-lg leading-8 text-neutral-700">
                Подготовим структуру, документы, презентацию и дорожную карту для инвесторов, акиматов, институтов развития или ассоциаций.
              </p>
            </div>
            <div className="space-y-5 text-lg">
              <div className="flex items-center gap-4"><MapPin className="text-[#5d1f25]" /> Астана</div>
              <div className="flex items-center gap-4"><Mail className="text-[#5d1f25]" /> info@lawlab.kz</div>
              <div className="flex items-center gap-4"><Phone className="text-[#5d1f25]" /> +7 777 766 16 16</div>
              <Button className="mt-4 rounded-2xl bg-[#5d1f25] px-7 py-6 text-base hover:bg-[#4a191e]">
                Написать Law Lab <ArrowRight className="ml-2" size={18} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-neutral-200 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 text-sm text-neutral-500 md:flex-row">
          <span>© Law Lab. Legal · Strategy · Infrastructure.</span>
          <span>Project Structuring & Legal Support Platform</span>
        </div>
      </footer>
    </div>
  );
}
