import { getDictionary } from "./disctionaries";
import NewsCard from "./news/component/NewsCard";
import NewsHeader from "./news/component/NewsHeader";

const Home = async ({ params }) => {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  // Dynamic import of data.json
  const dataModule = await import("../../data/data.json");
  const data = dataModule.default;

  return (
    <main className="mt-12">
      <NewsHeader dictionary={dictionary} />
      <section className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((item) => (
          <NewsCard key={item.id} item={item} lang={lang} />
        ))}
      </section>
    </main>
  );
};

export default Home;
