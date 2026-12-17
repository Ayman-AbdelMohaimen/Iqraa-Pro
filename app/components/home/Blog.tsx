import { memo } from 'react';
import { useQueries } from '@tanstack/react-query';
import { Link, Image } from '@salla.sa/twilight-theme-engine/common';
import { useDate } from '@salla.sa/twilight-theme-engine/hooks';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { blog } from '@salla.sa/twilight-theme-engine/api/blog';
import { ScrollCarousel } from '../common';
import { CalendarIcon, UserIcon } from '../icons';
import { blogArticleAuthor,
  blogArticleCategory,
  blogArticleExcerpt,
  blogArticleId,
  blogArticleReadingMinutes,
  type BlogArticleData,
} from '../../lib/blogArticle';
import { isEnglishLocale, pickLocalized } from '../../lib/i18nHelpers';

export interface BlogProps {
  data: {
    /** twilight.json `posts`: the articles the merchant picked, as ids or `{ id, … }`. */
    posts?: unknown[];
    /** Heading over the cards; the translated "Blog" when the block has none saved. */
    title?: string;
    /** Smaller text under the heading; hidden when empty. */
    description?: string;
    /** twilight.json `background_color`: the band's color; light gray when unset. */
    background_color?: string;
    position?: number;
    [key: string]: unknown;
  };
}

// The image repeats the title's link, so it stays out of the tab order and the
// accessibility tree. Both link adapters forward these; BaseLinkProps just
// doesn't declare them.
const IMAGE_LINK_PROPS = { tabIndex: -1, 'aria-hidden': true } as const;

function ArticleCard({ article }: { article: BlogArticleData }) {
  const { t, locale } = useTranslation();
  const { format } = useDate();
  const rawArticle = article as unknown as Record<string, unknown>;
  const localizedArticle: BlogArticleData = isEnglishLocale(locale)
    ? {
        ...article,
        title: pickLocalized(rawArticle, 'title', locale) || article.title,
        name: pickLocalized(rawArticle, 'name', locale) || article.name,
        summary: pickLocalized(rawArticle, 'summary', locale) || article.summary,
        promotion_title:
          pickLocalized(rawArticle, 'promotion_title', locale) || article.promotion_title,
        body: pickLocalized(rawArticle, 'body', locale) || article.body,
      }
    : article;
  const author = blogArticleAuthor(localizedArticle);
  const excerpt = blogArticleExcerpt(localizedArticle);
  const category = blogArticleCategory(localizedArticle);
  const readingMinutes = blogArticleReadingMinutes(localizedArticle);
  const rawCreatedAt = localizedArticle.created_at;
  const createdAt =
    rawCreatedAt && typeof rawCreatedAt === 'object' && 'formatted' in rawCreatedAt && !('date' in rawCreatedAt)
      ? (rawCreatedAt as { formatted?: string }).formatted
      : rawCreatedAt;
  // The API sends the date already written out ("31 ديسمبر 2024"); only a real date is formatted.
  const date =
    typeof createdAt === 'string' && Number.isNaN(Date.parse(createdAt))
      ? createdAt
      : createdAt && format(createdAt);
  const url = localizedArticle.url || '/blog';
  const imageSrc =
    typeof localizedArticle.image === 'string'
      ? localizedArticle.image
      : localizedArticle.image?.url || '';
  const articleTitle = localizedArticle.name || localizedArticle.title || '';

  return (
    <article className="s-blog-card">
      <Link to={url} className="s-blog-card__image" {...IMAGE_LINK_PROPS}>
        {imageSrc && (
          <Image
            src={imageSrc}
            alt=""
            className="w-full h-full object-cover"
            width={640}
            height={360}
          />
        )}
      </Link>

      <div className="s-blog-card__body">
        {category && <span className="s-blog-card__category">{category}</span>}

        <h3 className="s-blog-card__title">
          <Link to={url}>{articleTitle}</Link>
        </h3>

        {excerpt && <p className="s-blog-card__excerpt">{excerpt}</p>}

        <div className="s-blog-card__foot">
          {(date || author) && (
            <div className="s-blog-card__meta">
              {date && (
                <span>
                  <CalendarIcon aria-hidden="true" />
                  {date}
                </span>
              )}
              {author && (
                <span>
                  <UserIcon aria-hidden="true" />
                  {author}
                </span>
              )}
            </div>
          )}

          <div className="s-blog-card__foot-end">
            {readingMinutes != null && (
              <span className="s-blog-card__readtime">
                {readingMinutes} {t('blocks.blog.minutes_read', 'دقائق للقراءة')}
              </span>
            )}
            <Link to={url} className="s-blog-card__more">
              <span>{t('blocks.blog.read_more', 'أقرأ المزيد')}</span>
              <i className="sicon-arrow-left ltr:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * `blog` home block: the articles the merchant picked, as cards in the theme's
 * {@link ScrollCarousel}. The block only saves which articles were picked, so
 * each one's image, summary, author and date come from `blog/articles/<id>`.
 * Styling: `04-components/home-blocks.scss`.
 */
export const Blog = memo(function Blog({ data }: BlogProps) {
  const { t, locale } = useTranslation();
  const picked = (data.posts ?? [])
    .map((item) => ({ item, id: blogArticleId(item) }))
    .filter((entry): entry is { item: unknown; id: string } => Boolean(entry.id));

  const results = useQueries({
    queries: picked.map(({ id }) => ({ ...blog.queries.article(id), retry: false })),
  });

  // One slot per pick, in the picked order: a placeholder while its article
  // loads (so a pick that loads first doesn't jump ahead), then the fetched
  // article, or what the block saved if it can't be fetched.
  const slots = picked
    .map(({ item, id }, index) => {
      const result = results[index];
      if (result?.isLoading) return { id, article: null };
      const saved = item && typeof item === 'object' ? (item as BlogArticleData) : undefined;
      const article = (result?.data as BlogArticleData | undefined) ?? saved;
      return article?.name || article?.title ? { id, article } : undefined;
    })
    .filter((slot): slot is { id: string; article: BlogArticleData | null } => Boolean(slot));

  if (!slots.length) return null;

  // An empty title hides the heading; a block saved before the field existed has none.
  const rawData = data as Record<string, unknown>;
  const resolvedTitle = pickLocalized(rawData, 'title', locale);
  const resolvedDesc = pickLocalized(rawData, 'description', locale);
  const title = (resolvedTitle ?? t('blocks.home.blog', 'Blog')).trim();
  const description = resolvedDesc?.trim();
  const background = data.background_color?.trim();

  return (
    // The band is on the block's own wrapper: the engine's section takes a class, not a style.
    <div className="s-blog" style={background ? { backgroundColor: background } : undefined}>
      <div className="container">
        {(title || description) && (
          <div className="s-blog__head">
            <div className="s-blog__head-main">
              <span className="s-blog__badge" aria-hidden="true">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </span>
              <div className="s-blog__titles">
                {title && <h2 className="s-blog__title">{title}</h2>}
                {description && <p className="s-blog__desc">{description}</p>}
              </div>
            </div>
            <Link to="/blog" className="s-blog__all-btn">
              <span>{t('blocks.blog.view_all_articles', 'عرض كل المقالات')}</span>
              <i className="sicon-arrow-left ltr:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        )}

        <ScrollCarousel
          prevLabel={t('blocks.home.reviews_prev', 'Previous')}
          nextLabel={t('blocks.home.reviews_next', 'Next')}
        >
          {slots.map(({ id, article }, index) =>
            article ? (
              <ArticleCard key={`${id}:${index}`} article={article} />
            ) : (
              <div key={`${id}:${index}`} className="s-blog-card is-loading" />
            )
          )}
        </ScrollCarousel>
      </div>
    </div>
  );
});
