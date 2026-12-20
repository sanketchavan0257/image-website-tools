import React from 'react';
import { TOOLS, TOOL_CATEGORIES } from '../config/tools';

interface AboutViewProps {
  onNavigate: (path: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          About PixiForge
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          PixiForge is a free collection of {TOOLS.length} online image tools built to make everyday
          picture tasks fast and private. You can resize, compress, crop, convert, rotate, filter,
          merge and clean images directly in your web browser, without installing anything.
        </p>
      </header>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Why we built it</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Most people need to edit a picture only now and then: a photo that is too large for an
          application form, a logo that needs a transparent background, a screenshot that must
          become a PDF. Many websites for these jobs are slow, full of pop-ups, or require you to
          upload your private pictures to a server. We wanted a simple and trustworthy alternative.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Privacy first</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          The tools are designed to process your pictures inside your own browser using HTML5 Canvas
          and Web Workers, so ordinary editing does not require your files to be sent to us. The
          only exception is the optional AI background removal, where a temporary resized frame may
          be processed in memory and discarded immediately. Read the details in our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">What you can do</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700">
          {TOOL_CATEGORIES.map((c) => (
            <li key={c.id} className="rounded-xl bg-white border border-slate-200/80 px-4 py-3">
              <span className="font-semibold text-slate-900">{c.name}</span>
              <span className="text-slate-500"> — {c.count} tool{c.count > 1 ? 's' : ''}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Free and paid plans</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Every tool is available for free with reasonable limits, supported by advertising. Paid
          plans remove ads and raise batch limits for people who edit many images. See{' '}
          <a
            href="/pricing"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/pricing');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            Pricing
          </a>{' '}
          for details.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Learn more</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Our{' '}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            blog
          </a>{' '}
          has step-by-step guides for common image tasks. If you have a question, suggestion or
          problem, please visit the{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            Contact page
          </a>
          .
        </p>
      </section>
    </div>
  );
};
