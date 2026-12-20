import React from 'react';
import { Mail, Phone, Clock } from 'lucide-react';
import { getSupportEmail, getSupportPhone } from '../config/env';

interface ContactViewProps {
  onNavigate: (path: string) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const email = getSupportEmail();
  const phone = getSupportPhone();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Contact Us
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Have a question about a tool, a problem with your plan, or an idea for a new feature? We
          read every message and usually reply within one to two business days.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {email && (
          <a
            href={`mailto:${email}`}
            className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200/80 p-5 hover:border-blue-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="text-sm">
              <div className="font-bold text-slate-900">Email</div>
              <div className="text-blue-600 break-all">{email}</div>
            </div>
          </a>
        )}
        {phone && (
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            className="flex items-start gap-3 rounded-2xl bg-white border border-slate-200/80 p-5 hover:border-blue-300 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="text-sm">
              <div className="font-bold text-slate-900">Phone</div>
              <div className="text-slate-700">{phone}</div>
            </div>
          </a>
        )}
      </div>

      <section className="flex items-start gap-3 rounded-2xl bg-slate-100 p-5 text-sm text-slate-700">
        <Clock className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          For billing questions, please include the email address of your account and your payment
          reference so we can help you faster.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Before you write</h2>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Many answers are already available: see the{' '}
          <a
            href="/help"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/help');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            Help page
          </a>
          , our{' '}
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            guides
          </a>
          , and the{' '}
          <a
            href="/refund-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/refund-policy');
            }}
            className="text-blue-600 font-semibold hover:underline"
          >
            refund policy
          </a>
          .
        </p>
      </section>
    </div>
  );
};
