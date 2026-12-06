import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { CheckCircle2, LogIn, MessageSquarePlus, Pencil, Trash2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { BLUEPRINT_LIMITS, GuestbookEntryItem } from '../types/birthday';

interface GuestbookProps {
  celebrationId: string;
  brotherName: string;
  entries: GuestbookEntryItem[];
  loading: boolean;
  user: User | null;
  isAdmin: boolean;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
  onRequireSignIn: () => Promise<User | null>;
}

const RELATIONSHIP_PRESETS = [
  'Childhood Friend',
  'College Friend',
  'Sibling / Family',
  'Teammate',
];

export const Guestbook: React.FC<GuestbookProps> = ({
  celebrationId,
  brotherName,
  entries,
  loading,
  user,
  isAdmin,
  nameInputRef,
  onRequireSignIn,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [relationship, setRelationship] = useState('Childhood Friend');
  const [message, setMessage] = useState('');
  const [favoriteMemory, setFavoriteMemory] = useState('');
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (user?.displayName && !authorName && !editingEntryId) {
      setAuthorName(user.displayName.slice(0, BLUEPRINT_LIMITS.guestNameMax));
    }
  }, [user, authorName, editingEntryId]);

  const resetForm = () => {
    setAuthorName(user?.displayName?.slice(0, BLUEPRINT_LIMITS.guestNameMax) || '');
    setRelationship('Childhood Friend');
    setMessage('');
    setFavoriteMemory('');
    setEditingEntryId(null);
  };

  const handleSubmitWish = async (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    let activeUser = user;
    if (!activeUser) {
      activeUser = await onRequireSignIn();
      if (!activeUser) {
        setFeedback({
          type: 'error',
          text: 'Please sign in with Google to verify and post your wish.',
        });
        return;
      }
    }

    const cleanName = authorName.trim().slice(0, BLUEPRINT_LIMITS.guestNameMax);
    const cleanRelationship = relationship
      .trim()
      .slice(0, BLUEPRINT_LIMITS.guestRelationshipMax);
    const cleanMessage = message.trim().slice(0, BLUEPRINT_LIMITS.guestMessageMax);
    const cleanMemory = favoriteMemory
      .trim()
      .slice(0, BLUEPRINT_LIMITS.guestFavoriteMemoryMax);

    if (!cleanName || !cleanRelationship || !cleanMessage) {
      setFeedback({
        type: 'error',
        text: 'Please enter your name, relationship, and birthday wish.',
      });
      return;
    }

    setSubmitting(true);
    try {
      if (editingEntryId) {
        const path = `celebrations/${celebrationId}/guestbook/${editingEntryId}`;
        try {
          await updateDoc(
            doc(db, 'celebrations', celebrationId, 'guestbook', editingEntryId),
            {
              authorName: cleanName,
              relationship: cleanRelationship,
              message: cleanMessage,
              favoriteMemory: cleanMemory,
              isPublic: true,
              updatedAt: serverTimestamp(),
            }
          );
          resetForm();
          setFeedback({
            type: 'success',
            text: 'Your birthday wish has been updated.',
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, path);
        }
      } else {
        const path = `celebrations/${celebrationId}/guestbook`;
        try {
          await addDoc(collection(db, path), {
            authorId: activeUser.uid,
            authorName: cleanName,
            relationship: cleanRelationship,
            message: cleanMessage,
            favoriteMemory: cleanMemory,
            isPublic: true,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          resetForm();
          setFeedback({
            type: 'success',
            text: `Your birthday wish for ${brotherName} is now live in the guestbook.`,
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (entry: GuestbookEntryItem) => {
    setEditingEntryId(entry.id);
    setAuthorName(entry.authorName);
    setRelationship(entry.relationship);
    setMessage(entry.message);
    setFavoriteMemory(entry.favoriteMemory);
    setFeedback(null);
    nameInputRef.current?.focus();
  };

  const handleDeleteEntry = async (entryId: string) => {
    const path = `celebrations/${celebrationId}/guestbook/${entryId}`;
    try {
      await deleteDoc(doc(db, 'celebrations', celebrationId, 'guestbook', entryId));
      if (editingEntryId === entryId) {
        resetForm();
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const formatEntryDate = (ms: number) => {
    if (!ms) return 'Just now';
    return new Date(ms).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <section
      id="guestbook"
      className="border-t border-white/10 bg-[#060911] py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="space-y-2 max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-xs text-[#F5C451]">
            <span>Friends Guestbook</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{entries.length} Wishes Signed</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
            Leave a Birthday Wish for {brotherName}
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Drop a note, a favorite memory, or a toast as he turns 20 on December 7, 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Composer Form */}
          <div className="lg:col-span-5 bg-[#0C1324] border border-white/10 rounded-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmitWish} className="space-y-4">
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
                <h3 className="font-display text-lg font-semibold text-white">
                  {editingEntryId ? 'Edit Your Wish' : 'Sign the Guestbook'}
                </h3>
                {user ? (
                  <span className="text-xs text-[#34D399] font-medium truncate max-w-[160px]">
                    Verified · {user.displayName || 'Signed in'}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => void onRequireSignIn()}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5C451] hover:underline whitespace-nowrap shrink-0"
                  >
                    <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                    Sign in with Google
                  </button>
                )}
              </div>

              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-xs font-medium text-white/85 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  id="guest-name"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.guestNameMax}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g., Siddharth Verma"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              <div>
                <label
                  htmlFor="guest-relationship"
                  className="block text-xs font-medium text-white/85 mb-1.5"
                >
                  How You Know {brotherName}
                </label>
                <input
                  id="guest-relationship"
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.guestRelationshipMax}
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="e.g., College Friend"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {RELATIONSHIP_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRelationship(preset)}
                      className={`text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                        relationship === preset
                          ? 'bg-[#F5C451] text-[#060911] font-medium border-[#F5C451]'
                          : 'bg-white/5 text-white/70 border-white/10 hover:text-white'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="guest-message"
                  className="block text-xs font-medium text-white/85 mb-1.5"
                >
                  Birthday Wish
                </label>
                <textarea
                  id="guest-message"
                  required
                  rows={4}
                  maxLength={BLUEPRINT_LIMITS.guestMessageMax}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Write your 20th birthday note for ${brotherName}...`}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
                <p className="mt-1 text-[11px] text-white/55 text-right font-mono tabular-nums">
                  {message.length}/{BLUEPRINT_LIMITS.guestMessageMax}
                </p>
              </div>

              <div>
                <label
                  htmlFor="guest-memory"
                  className="block text-xs font-medium text-white/85 mb-1.5"
                >
                  Favorite Shared Memory (Optional)
                </label>
                <input
                  id="guest-memory"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.guestFavoriteMemoryMax}
                  value={favoriteMemory}
                  onChange={(e) => setFavoriteMemory(e.target.value)}
                  placeholder="e.g., Late-night road trip after finals"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 p-3 rounded-lg border text-xs ${
                    feedback.type === 'success'
                      ? 'bg-[#0D231B] border-[#34D399]/35 text-[#6EE7B7]'
                      : 'bg-[#2A1115] border-red-400/35 text-red-300'
                  }`}
                >
                  {feedback.type === 'success' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] disabled:opacity-50 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                  {submitting
                    ? 'Posting Wish...'
                    : editingEntryId
                    ? 'Save Updated Wish'
                    : user
                    ? 'Post Birthday Wish'
                    : 'Sign In & Post Wish'}
                </button>

                {editingEntryId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2.5 text-xs font-medium text-white/75 border border-white/15 rounded-lg hover:text-white min-h-[44px]"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right: Wishes Feed */}
          <div className="lg:col-span-7 space-y-5">
            {loading && entries.length === 0 ? (
              <div className="space-y-4">
                {[0, 1].map((item) => (
                  <div
                    key={item}
                    className="h-36 rounded-2xl bg-[#0C1324] border border-white/10 animate-pulse"
                  />
                ))}
              </div>
            ) : entries.length === 0 ? (
              <div className="bg-[#0C1324] border border-white/10 rounded-2xl p-10 text-center space-y-2">
                <p className="font-display text-lg font-medium text-white">
                  Be the first friend to sign
                </p>
                <p className="text-sm text-white/65">
                  Leave the opening birthday note for {brotherName}'s 20th milestone.
                </p>
              </div>
            ) : (
              entries.map((entry) => {
                const canModify =
                  !entry.isDefault &&
                  Boolean(user && (user.uid === entry.authorId || isAdmin));

                return (
                  <article
                    key={entry.id}
                    className="bg-[#0C1324] border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4 hover:border-[#F5C451]/35 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {entry.authorName}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                          <span className="text-[#F5C451]">{entry.relationship}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatEntryDate(entry.createdAtMs)}
                          </span>
                        </div>
                      </div>

                      {canModify && (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(entry)}
                            aria-label={`Edit wish from ${entry.authorName}`}
                            className="p-2 text-white/65 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteEntry(entry.id)}
                            aria-label={`Delete wish from ${entry.authorName}`}
                            className="p-2 text-white/65 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>

                    <p className="text-[15px] text-white/85 leading-relaxed">
                      {entry.message}
                    </p>

                    {entry.favoriteMemory && (
                      <div className="pt-3 border-t border-white/10 text-xs text-white/65">
                        <span className="font-medium text-[#F5C451]">Favorite memory: </span>
                        <span>{entry.favoriteMemory}</span>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
