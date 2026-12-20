import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '../config/blog';
import { getToolBySlug } from '../config/tools';

interface BlogViewProps {
  slug?: string; // when omitted, the blog index is shown
  onNavigate: (path: string) => void;
}

const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

export const BlogView: React.FC<BlogViewProps> = ({ slug, onNavigate }) => {
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  // Article structured data (helps Google understand the page)
  useEffect(() => {
    if (!post) return;
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'blog-jsonld';
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Organization', name: 'PixiForge' },
      publisher: { '@type': 'Organization', name: 'PixiForge' },
      mainEntityOfPage: `https://pixiforge.in/blog/${post.slug}`,
    });
    document.head.appendChild(el);
    return () => {
      el.remove();
    };
  }, [post]);

  if (slug && !post) {
    return (
      <div className="max-w-md mx-auto text-center py-24 px-4 space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Article Not Found</h1>
        <p className="text-sm text-slate-500">We could not find the article you were looking for.</p>
        <button
          onClick={() => onNavigate('/blog')}
          className="px-6 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  // ---------- Single article ----------
  if (post) {
    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <a
          href="/blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/blog');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> All articles
        </a>

        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> {post.readMinutes} min read
            </span>
            <span>By the PixiForge Team</span>
          </div>
          <p className="text-base text-slate-600 leading-relaxed">{post.intro}</p>
        </header>

        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {p}
              </p>
            ))}
            {section.list && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                {section.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <aside className="rounded-3xl bg-blue-50 border border-blue-100 p-6 space-y-3">
          <h2 className="text-base font-bold text-slate-900">Try the tools mentioned in this article</h2>
          <div className="flex flex-wrap gap-2">
            {post.relatedTools.map((s) => {
              const t = getToolBySlug(s);
              if (!t) return null;
              return (
                <a
                  key={s}
                  href={`/${t.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/${t.slug}`);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white border border-blue-200 text-xs font-semibold text-blue-700 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  {t.name}
                </a>
              );
            })}
          </div>
        </aside>
      </article>
    );
  }

  // ---------- Blog index ----------
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          PixiForge Blog
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
          Practical guides on resizing, compressing, converting and protecting your images.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {BLOG_POSTS.map((p) => (
          <a
            key={p.slug}
            href={`/blog/${p.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${p.slug}`);
            }}
            className="group block bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 space-y-3 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span>{formatDate(p.date)}</span>
              <span>•</span>
              <span>{p.readMinutes} min read</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 leading-snug">
              {p.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{p.description}</p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
              Read article <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
