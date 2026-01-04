const NewsDetailsHeader = ({ dictionary }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <a
        href={`/`}
        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white transition hover:border-cyan-300/40 hover:text-cyan-200"
      >
        {dictionary?.backToHome}
      </a>
    </div>
  );
};

export default NewsDetailsHeader;
