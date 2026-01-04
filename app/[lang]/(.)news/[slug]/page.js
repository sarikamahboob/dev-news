import Modal from "@/components/common/Modal";
import { getDictionary } from "../../disctionaries";
import NewsDetailsBody from "../../news/component/NewsDetailsBody";

const NewsModal = async ({ params }) => {
  const { slug, lang } = await params;
  const dictionary = await getDictionary(lang);
  // Dynamic import of data.json
  const dataModule = await import("../../../../data/data.json");
  const data = dataModule.default;
  const news = data.find((item) => item.slug === slug);

  if (!news) {
    return (
      <Modal>
        <div className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">
            News Not Found
          </h2>
          <p className="text-zinc-400">
            This News with {slug} id was not found!
          </p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal>
      <main className="mt-12">
        <NewsDetailsBody news={news} />
      </main>
    </Modal>
  );
};

export default NewsModal;
