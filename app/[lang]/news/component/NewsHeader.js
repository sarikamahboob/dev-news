const NewsHeader = ({ dictionary }) => {
  const { sectionTitle, sectionSubTitle } = dictionary;
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-xl font-semibold text-white">{sectionTitle}</h2>
        <p className="mt-1 text-sm text-zinc-400">{sectionSubTitle}</p>
      </div>
    </div>
  );
};

export default NewsHeader;
