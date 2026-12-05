import SectionHeading from "../common/SectionHeading";
import SearchBar from "../common/SearchBar";

const heroTitle = "Popüler uygulamaları keşfet ve analiz et";
const heroDescription =
  "Kullanıcı yorumları, puanlar ve kategori bazlı analizlerle uygulamalar hakkında daha bilinçli kararlar ver.";

const HeroSection = () => {
  return (
    <section className="w-full bg-background">
      {/* SECTION CONTAINER */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16">
        <div className="flex max-w-3xl flex-col items-start gap-4">
          <div className="flex bg-accent-subtle text-accent rounded-lg px-1.5 py-1 text-sm">
            Uygulama Analizi
          </div>
          <SectionHeading
            title={heroTitle}
            as="h1"
            description={heroDescription}
            t_size="text-5xl"
          />
          {/* SEARCH BAR */}
          <SearchBar />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
