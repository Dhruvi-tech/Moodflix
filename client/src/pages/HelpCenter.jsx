import React, { useState } from 'react';
import {
  HelpCircle,
  ShieldCheck,
  Sparkles,
  Tv,
  ChevronDown,
  ChevronUp,
  MessageSquare,
} from 'lucide-react';
import FeedbackModal from '../components/FeedbackModal';

const FAQS = [
  {
    question: 'How does mood-based movie discovery work in MoodFlix?',
    answer:
      'MoodFlix groups cinema into 16 emotional palettes (Happy, Thriller, Chill, Romantic, etc.). Rather than browsing generic genres, our algorithm matches your emotional intent with curated titles and explains why that specific film fits your state of mind.',
  },
  {
    question: 'Are all 222+ "Free Movies" on MoodFlix truly 100% legal?',
    answer:
      'Yes. MoodFlix only indexes legal public domain master prints (such as Charlie Chaplin classics, The General, Carnival of Souls) and official studio releases uploaded legitimately to YouTube by verified copyright holders. No piracy, torrents, or credit card requirements.',
  },
  {
    question: 'What is Strict Platform Isolation?',
    answer:
      'If you select "Netflix", you see exclusively Netflix titles (104 films) with zero contamination from Amazon Prime or rental stores. If you select "Prime Video", only Prime titles appear. This eliminates unselected subscription clutter entirely.',
  },
  {
    question: 'Why does MoodFlix open external official links instead of playing Netflix in-app?',
    answer:
      'Commercial OTT platforms (Netflix, Amazon Prime) require DRM protection and personal account authorization. MoodFlix acts as a discovery layer: our audited links open the official streaming player directly on their respective apps without dead 404 search loops.',
  },
  {
    question: 'How do I add movies to my Watchlist or Favourites?',
    answer:
      'Log in with your user account (or click "1-Click Guest User" on the login page). When viewing any movie card or details page, click the Bookmark icon for Watchlist or Heart icon for Favourites. Your choices are persisted in MongoDB.',
  },
  {
    question: 'What Indian regional languages are supported?',
    answer:
      'MoodFlix supports 19 Indian languages including Kannada, Telugu, Tamil, Malayalam, Hindi, Bengali, Marathi, Gujarati, Punjabi, Odia, Assamese, and Urdu.',
  },
];

export default function HelpCenter() {
  const [openIndex, setOpenIndex] = useState(0);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <div className="help-page page-wrapper container py-12 max-w-4xl mx-auto text-slate-100">
      {/* Page Header */}
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold">
          <HelpCircle size={14} />
          <span>Support & Documentation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-white">
          MoodFlix Help & FAQ Center
        </h1>
        <p className="text-sm text-gray-400 max-w-xl mx-auto">
          Learn how to get the most out of our mood-based discovery engine, streaming filters, and free cinema library.
        </p>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/40 transition-all">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
            <ShieldCheck size={20} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">100% Legal Free Cinema</h3>
          <p className="text-xs text-gray-400">
            222+ public domain & verified YouTube films without credit cards or trial traps.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/40 transition-all">
          <div className="w-9 h-9 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center mb-3">
            <Tv size={20} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">Strict Platform Isolation</h3>
          <p className="text-xs text-gray-400">
            Netflix-only and Prime-only filtering guarantees zero cross-platform noise.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/40 transition-all">
          <div className="w-9 h-9 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-3">
            <Sparkles size={20} />
          </div>
          <h3 className="font-bold text-sm text-white mb-1">16 Mood Palettes</h3>
          <p className="text-xs text-gray-400">
            Categorized by genuine human emotional state rather than generic alphabetic listings.
          </p>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-3 mb-10">
        <h2 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h2>
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleAccordion(idx)}
                className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
              >
                <span className="text-sm font-semibold text-white">{faq.question}</span>
                <span className="text-gray-400">
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>
              {isOpen && (
                <div className="px-4 pb-4 text-xs text-gray-300 leading-relaxed border-t border-white/5 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Request / Feedback Callout */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900/40 via-pink-900/20 to-purple-900/40 border border-purple-500/30 text-center space-y-3">
        <h3 className="text-base font-bold text-white">Can't find a film or found a broken stream?</h3>
        <p className="text-xs text-gray-300 max-w-md mx-auto">
          Our team updates links and catalog items weekly. Submit a movie request or bug report directly.
        </p>
        <button
          type="button"
          onClick={() => setIsFeedbackOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/30 transition-all"
        >
          <MessageSquare size={14} />
          <span>Open Request / Feedback Modal</span>
        </button>
      </div>

      {/* Feedback Modal Trigger */}
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
    </div>
  );
}
