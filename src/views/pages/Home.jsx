import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import HowItWorks from "../components/HowItWorks";
import ValueProps from "../components/ValueProps";
import CTASection from "../components/CTASection";
import { categoryIcons } from "../icons";
import { useHomeController } from "../../controllers/useHomeController";

export default function Home() {
  const { featured, exploreCategories: explore } = useHomeController();

  return (
    <>
      <Hero />

      <section className="bg-mist/60 py-10">
        <div className="container-app grid gap-8 lg:grid-cols-[1fr_290px]">
          <div className="space-y-10">
            <div>
              <h2 className="mb-4 text-sm font-extrabold text-ink">Explora por categoría</h2>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {explore.map((c) => {
                  const Icon = categoryIcons[c.icon];
                  const isViolet = c.accent === "violet";
                  return (
                    <Link
                      key={c.id}
                      to={`/servicios?categoria=${c.id}`}
                      className="group flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-cardHover"
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                          isViolet ? "bg-violet text-white" : "bg-leaf text-white"
                        }`}
                      >
                        <Icon size={20} />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span className="block truncate text-sm font-bold text-ink">
                          {c.name}
                        </span>
                        <span className="text-xs text-graphite">(Ver servicios)</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-graphite transition group-hover:text-leaf"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-extrabold text-ink">Servicios destacados</h2>
                <Link
                  to="/servicios"
                  className="inline-flex items-center gap-1 text-sm font-bold text-leaf hover:underline"
                >
                  Ver todos <ArrowRight size={15} />
                </Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {featured.map((s) => (
                  <ServiceCard key={s.id} service={s} variant="featured" />
                ))}
              </div>
            </div>
          </div>

          <ValueProps />
        </div>
      </section>

      <HowItWorks />
      <CTASection />
    </>
  );
}
