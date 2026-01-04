import { formatNumber, renderTags } from "@/utils/helper";
import Image from "next/image";

const NewsDetailsBody = ({ news }) => {
  const thumbnailPath = news?.thumbnail && `/images/${news.thumbnail}`;
  const authorAvatarPath =
    news?.author_avatar && `/images/${news.author_avatar}`;

  // Get first line/sentence of description
  const getFirstLine = (description) => {
    if (!description) return "";
    // Split by newline first, then by period
    const firstLine = description.split("\n")[0];
    const firstSentence = firstLine.split(".")[0];
    // Return first sentence if it's meaningful, otherwise first line
    return firstSentence.length > 20 ? firstSentence + "." : firstLine;
  };

  const firstLineDescription = getFirstLine(news?.description);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
      <article className="rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-transparent p-[1px] reveal">
        <div className="rounded-2xl border border-white/10 bg-[var(--surface)] p-6 shadow-[0_24px_50px_rgba(5,8,16,0.55)]">
          <h3 className="text-3xl font-semibold text-white">{news?.title}</h3>
          <p className="mt-3 text-base text-zinc-300">{firstLineDescription}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            <div className="flex items-center gap-2">
              <Image
                src={authorAvatarPath}
                alt="Author Jules Wang"
                className="h-8 w-8 rounded-full object-cover"
                width={32}
                height={32}
              />
              <span className="text-sm font-medium text-white">
                {news?.author_name}
              </span>
            </div>
            <span className="text-xs text-zinc-500">•</span>
            <span>
              {news?.published_date
                ? `Published on ${new Date(
                    news.published_date
                  ).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}`
                : "Recently published"}
            </span>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={thumbnailPath}
              alt="Circuit board thumbnail"
              className="h-full w-full object-cover"
              width={800}
              height={450}
            />
          </div>
          <div className="mt-6 space-y-4 text-sm leading-7 text-zinc-300">
            <p>{news?.description}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div
          className="rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-transparent p-[1px] reveal"
          style={{ animationDelay: "120ms" }}
        >
          <div className="rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-[0_24px_50px_rgba(5,8,16,0.55)]">
            <h4 className="text-sm font-semibold text-white">Engagement</h4>
            <div className="mt-4 space-y-3 text-sm text-zinc-300">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-emerald-300"
                  >
                    <path
                      d="M12 4L5 11H9V20H15V11H19L12 4Z"
                      fill="currentColor"
                    />
                  </svg>
                  Upvotes
                </span>
                <span className="text-white">
                  {formatNumber(news?.upvotes)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 text-rose-300"
                  >
                    <path
                      d="M12 20L19 13H15V4H9V13H5L12 20Z"
                      fill="currentColor"
                    />
                  </svg>
                  Downvotes
                </span>
                <span className="text-white">
                  {formatNumber(news?.downvotes)}
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-zinc-400">
              <span className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 text-zinc-500"
                >
                  <path
                    d="M2 12C4.5 7 7.5 5 12 5C16.5 5 19.5 7 22 12C19.5 17 16.5 19 12 19C7.5 19 4.5 17 2 12Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
                Views
              </span>
              <span className="text-white">{formatNumber(news?.views)}</span>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-transparent p-[1px] reveal"
          style={{ animationDelay: "200ms" }}
        >
          <div className="rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-[0_24px_50px_rgba(5,8,16,0.55)]">
            <h4 className="text-sm font-semibold text-white">Tags</h4>
            <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-cyan-200/80">
              {renderTags(news?.tags)}
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl bg-gradient-to-br from-white/15 via-white/5 to-transparent p-[1px] reveal"
          style={{ animationDelay: "280ms" }}
        >
          <div className="rounded-2xl border border-white/10 bg-[var(--surface)] p-5 shadow-[0_24px_50px_rgba(5,8,16,0.55)]">
            <h4 className="text-sm font-semibold text-white">Author</h4>
            <div className="mt-4 flex items-center gap-3">
              <div className="rounded-full bg-white/10 p-[2px]">
                <Image
                  src={authorAvatarPath}
                  alt={news?.author_name}
                  className="h-12 w-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  {news?.author_name}
                </p>
                <p className="text-xs text-zinc-400">
                  {news?.author_description}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-zinc-400">
              Published on{" "}
              <time datetime={news?.published_date}>
                {news?.published_date
                  ? new Date(news.published_date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Recently published"}
              </time>
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default NewsDetailsBody;
