import React, { useState, useEffect } from 'react';
import { X, Send, AlertCircle, CheckCircle2, Sparkles, Star } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
  { id: 'movie-request', label: '🎬 Request a Movie', desc: 'Ask for a missing title' },
  { id: 'broken-link', label: '⚠️ Report Broken Link', desc: 'Expired or blocked stream' },
  { id: 'mood-suggestion', label: '✨ Suggest Mood/Vibe', desc: 'Propose a new emotional tag' },
  { id: 'general', label: '💬 General Feedback', desc: 'Share your thoughts or UI tips' },
];

export default function FeedbackModal({ isOpen, onClose, initialCategory = 'movie-request', initialTitle = '' }) {
  const { user } = useAuth();
  const [category, setCategory] = useState(initialCategory);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState(initialTitle);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCategory(initialCategory || 'movie-request');
      setTitle(initialTitle || '');
      setError('');
      setSuccess(false);
      if (user) {
        setName((prev) => prev || user.name || '');
        setEmail((prev) => prev || user.email || '');
      }
    }
  }, [isOpen, initialCategory, initialTitle, user]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetForm = () => {
    setCategory(initialCategory || 'movie-request');
    setName(user?.name || '');
    setEmail(user?.email || '');
    setTitle('');
    setMessage('');
    setRating(5);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email, and message.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Connects to our backend feedback endpoint
      await api.post('/feedback', {
        name: name.trim(),
        email: email.trim(),
        category,
        title: title.trim(),
        message: message.trim(),
        rating,
      });

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        resetForm();
        onClose();
      }, 1800);
    } catch (err) {
      // Surface validation / client errors (4xx); only offline/5xx uses api.js fallback
      const serverMsg = err.response?.data?.message;
      setError(serverMsg || 'Unable to submit feedback right now. Please check your details and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg p-6 bg-slate-900/95 border border-purple-500/30 rounded-2xl shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2 mb-2 text-purple-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles size={14} />
          <span>Community Feedback & Requests</span>
        </div>
        <h2 className="text-xl font-bold font-serif text-white mb-1">
          Help Us Improve MoodFlix
        </h2>
        <p className="text-xs text-gray-400 mb-4">
          Request a film, report an issue, or let us know how your experience was.
        </p>

        {success ? (
          <div className="py-8 text-center space-y-2">
            <CheckCircle2 size={48} className="mx-auto text-emerald-400 animate-bounce" />
            <h3 className="text-lg font-bold text-white">Thank You!</h3>
            <p className="text-xs text-gray-400">
              Your submission has been logged and sent to the MoodFlix team.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-2.5 bg-red-500/15 border border-red-500/30 rounded-lg text-xs text-red-300">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            {/* Category Selector */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                Feedback Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-2 rounded-xl text-left border transition-all text-xs ${
                      category === cat.id
                        ? 'bg-purple-600/20 border-purple-500 text-white font-semibold'
                        : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-gray-200'
                    }`}
                  >
                    <div className="font-medium truncate">{cat.label}</div>
                    <div className="text-[10px] text-gray-400 opacity-80 truncate">{cat.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Rao"
                  className="w-full px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. ananya@example.com"
                  className="w-full px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            {/* Movie Title / Subject */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                {category === 'movie-request'
                  ? 'Movie Title & Year'
                  : category === 'broken-link'
                  ? 'Affected Movie'
                  : 'Subject'}
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  category === 'movie-request'
                    ? 'e.g. Swades (2004) or Kantara'
                    : 'e.g. YouTube stream unavailable'
                }
                className="w-full px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Message Details */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Details / Notes</label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us more about your movie request or the issue you found..."
                className="w-full px-3 py-2 text-xs bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            {/* Rating Stars */}
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">
                Rate Your Overall Experience
              </label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-yellow-400 hover:scale-110 transition-transform"
                  >
                    <Star
                      size={18}
                      className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}
                    />
                  </button>
                ))}
                <span className="text-xs text-gray-400 ml-2">{rating} / 5 Stars</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-gray-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md shadow-purple-500/25 hover:opacity-95 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send size={13} />
                <span>{loading ? 'Submitting...' : 'Send Feedback'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
