import { notFound } from "next/navigation";
import { getDictionary } from "../../disctionaries";
import NewsDetailsBody from "../component/NewsDetailsBody";
import NewsDetailsHeader from "../component/NewsDetailsHeader";

const NewsDetails = async ({ params }) => {
  const { slug, lang } = await params;
  const dictionary = await getDictionary(lang);
  // Dynamic import of data.json
  const dataModule = await import("../../../../data/data.json");
  const data = dataModule.default;
  const news = data?.find((item) => item.slug === slug);

  if (!news) {
    notFound();
  }

  return (
    <main className="mt-12">
      <NewsDetailsHeader dictionary={dictionary} />
      <NewsDetailsBody news={news} />
    </main>
  );
};

export default NewsDetails;
