import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  { icon: Database, number: "01", title: "Veriyi topluyoruz", text: "Uygulamalara ait puanları, yorumları ve temel bilgileri tek bir yerde bir araya getiriyoruz." },
  { icon: BrainCircuit, number: "02", title: "Yorumları analiz ediyoruz", text: "Kullanıcı yorumlarını duygu açısından inceleyerek genel eğilimi görünür hale getiriyoruz." },
  { icon: BarChart3, number: "03", title: "Karşılaştırmayı kolaylaştırıyoruz", text: "Filtreler ve anlaşılır göstergeler sayesinde aradığınız uygulamayı daha hızlı keşfedebilirsiniz." },
];

const AboutPage = () => {
  return (
    <main className="w-full bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <section className="relative overflow-hidden rounded-2xl border border-border bg-surface px-6 py-10 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative max-w-3xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-subtle px-3 py-1.5 text-sm font-medium text-accent-hover">
              <Search size={15} aria-hidden="true" /> AppAnalyzer hakkında
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Uygulamaları daha bilinçli keşfedin.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              AppAnalyzer, uygulama mağazalarındaki karmaşık bilgileri sade ve anlamlı içgörülere dönüştürmek için tasarlanmış bir analiz platformudur.
            </p>
            <Link to="/applications" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-background transition-colors hover:bg-accent-hover">
              Uygulamaları keşfet <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="mission-heading">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Amacımız</p>
            <h2 id="mission-heading" className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Sayıları anlamlı kararlara dönüştürmek.</h2>
            <p className="mt-4 leading-7 text-muted">Bir uygulamanın yalnızca puanına bakmak, kullanıcı deneyiminin tamamını anlatmaz. Bu yüzden puanları, yorum sayılarını ve duygu analizlerini birlikte sunarak daha dengeli bir bakış açısı oluşturuyoruz.</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              [ShieldCheck, "Daha net", "Karar vermeyi kolaylaştıran sade bir görünüm."],
              [BrainCircuit, "Daha akıllı", "Yorumların ardındaki genel duyguyu fark edin."],
              [CheckCircle2, "Daha pratik", "İhtiyacınıza uygun uygulamayı hızlıca bulun."],
            ].map(([Icon, title, text]) => (
              <div key={title} className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/60">
                <Icon className="text-accent" size={24} aria-hidden="true" />
                <h3 className="mt-4 font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16" aria-labelledby="process-heading">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">Nasıl çalışır?</p>
              <h2 id="process-heading" className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">Veriden içgörüye, üç adımda.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted">Her özelliği, kullanıcıların doğru uygulamayı seçmesine yardımcı olmak için tasarladık.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, number, title, text }) => (
              <article key={number} className="rounded-xl border border-border bg-surface-secondary p-6">
                <div className="flex items-center justify-between"><Icon className="text-accent" size={25} aria-hidden="true" /><span className="font-mono text-sm text-muted">{number}</span></div>
                <h3 className="mt-8 text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 flex flex-col items-start justify-between gap-5 rounded-xl border border-accent/30 bg-accent-subtle p-6 sm:flex-row sm:items-center sm:p-8">
          <div><h2 className="text-2xl font-bold text-foreground">Keşfetmeye hazır mısınız?</h2><p className="mt-2 text-muted">Uygulama kataloğuna göz atarak başlayın.</p></div>
          <Link to="/applications" className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-accent px-4 py-2.5 font-medium text-accent-hover transition-colors hover:bg-accent hover:text-background">Tüm uygulamalar <ArrowRight size={17} aria-hidden="true" /></Link>
        </section>
      </div>
    </main>
  );
};

export default AboutPage;
