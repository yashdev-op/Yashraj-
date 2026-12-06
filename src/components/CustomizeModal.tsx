import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { Check, Copy, Link2, LogIn, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { PRESET_IMAGE_ASSETS } from '../data/defaultCelebration';
import {
  BIRTHDAY_ISO_REGEX,
  BLUEPRINT_LIMITS,
  CelebrationData,
  IMAGE_URL_REGEX,
} from '../types/birthday';

interface CustomizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  celebrationId: string;
  celebrationExistsInDb: boolean;
  celebration: CelebrationData;
  user: User | null;
  canEditCurrent: boolean;
  onRequireSignIn: () => Promise<User | null>;
  onSwitchCelebrationId: (newId: string) => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  isOpen,
  onClose,
  celebrationId,
  celebrationExistsInDb,
  celebration,
  user,
  canEditCurrent,
  onRequireSignIn,
  onSwitchCelebrationId,
}) => {
  const [brotherName, setBrotherName] = useState(celebration.brotherName);
  const [senderName, setSenderName] = useState(celebration.senderName);
  const [birthdayIso, setBirthdayIso] = useState(celebration.birthdayIso);
  const [heroSubtitle, setHeroSubtitle] = useState(celebration.heroSubtitle);
  const [cardHeadline, setCardHeadline] = useState(celebration.cardHeadline);
  const [cardMessage, setCardMessage] = useState(celebration.cardMessage);
  const [cardPostscript, setCardPostscript] = useState(celebration.cardPostscript);
  const [coverPhotoUrl, setCoverPhotoUrl] = useState(celebration.coverPhotoUrl);
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setBrotherName(celebration.brotherName);
    setSenderName(celebration.senderName);
    setBirthdayIso(celebration.birthdayIso);
    setHeroSubtitle(celebration.heroSubtitle);
    setCardHeadline(celebration.cardHeadline);
    setCardMessage(celebration.cardMessage);
    setCardPostscript(celebration.cardPostscript);
    setCoverPhotoUrl(celebration.coverPhotoUrl);
    setErrorMsg(null);
  }, [isOpen, celebration]);

  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}${window.location.pathname}${
    celebrationId === 'twenty' ? '' : `?c=${encodeURIComponent(celebrationId)}`
  }`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setErrorMsg('Could not copy automatically—copy the link shown above.');
    }
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);

    let activeUser = user;
    if (!activeUser) {
      activeUser = await onRequireSignIn();
      if (!activeUser) {
        setErrorMsg('Sign in with Google to save and publish your customized birthday link.');
        return;
      }
    }

    const cleanBrother = brotherName.trim().slice(0, BLUEPRINT_LIMITS.brotherNameMax);
    const cleanSender = senderName.trim().slice(0, BLUEPRINT_LIMITS.senderNameMax);
    const cleanIso = birthdayIso.trim().slice(0, BLUEPRINT_LIMITS.birthdayIsoMax);
    const cleanSubtitle = heroSubtitle.trim().slice(0, BLUEPRINT_LIMITS.heroSubtitleMax);
    const cleanHeadline = cardHeadline.trim().slice(0, BLUEPRINT_LIMITS.cardHeadlineMax);
    const cleanMessage = cardMessage.trim().slice(0, BLUEPRINT_LIMITS.cardMessageMax);
    const cleanPs = cardPostscript.trim().slice(0, BLUEPRINT_LIMITS.cardPostscriptMax);
    const cleanCover = coverPhotoUrl.trim().slice(0, BLUEPRINT_LIMITS.photoUrlMax);

    if (!cleanBrother || !cleanSender || !cleanSubtitle || !cleanHeadline || !cleanMessage) {
      setErrorMsg('Please complete all required card fields.');
      return;
    }

    if (!BIRTHDAY_ISO_REGEX.test(cleanIso)) {
      setErrorMsg('Birthday date/time must match YYYY-MM-DDTHH:mm:ss (e.g., 2026-12-07T00:00:00).');
      return;
    }

    if (!IMAGE_URL_REGEX.test(cleanCover)) {
      setErrorMsg('Cover photo URL must start with https:// or use a curated preset.');
      return;
    }

    setSaving(true);
    try {
      let targetId = celebrationId;
      let isNewDoc = !celebrationExistsInDb;

      if (celebrationExistsInDb && !canEditCurrent) {
        const slugBase = cleanBrother
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'brother';
        targetId = `${slugBase}-20-${activeUser.uid.slice(0, 6)}`;
        isNewDoc = true;
      }

      const docRef = doc(db, 'celebrations', targetId);
      const path = `celebrations/${targetId}`;

      if (isNewDoc) {
        try {
          await setDoc(docRef, {
            brotherName: cleanBrother,
            senderName: cleanSender,
            turningAge: 20,
            birthdayIso: cleanIso,
            heroSubtitle: cleanSubtitle,
            cardHeadline: cleanHeadline,
            cardMessage: cleanMessage,
            cardPostscript: cleanPs,
            coverPhotoUrl: cleanCover,
            isPublished: true,
            ownerId: activeUser.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          if (targetId !== celebrationId) {
            onSwitchCelebrationId(targetId);
          }
          onClose();
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      } else {
        try {
          await updateDoc(docRef, {
            brotherName: cleanBrother,
            senderName: cleanSender,
            turningAge: 20,
            birthdayIso: cleanIso,
            heroSubtitle: cleanSubtitle,
            cardHeadline: cleanHeadline,
            cardMessage: cleanMessage,
            cardPostscript: cleanPs,
            coverPhotoUrl: cleanCover,
            isPublished: true,
            updatedAt: serverTimestamp(),
          });
          onClose();
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, path);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-heading"
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-[#0C1324] text-white border border-white/15 rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3
              id="customize-heading"
              className="font-display text-2xl font-semibold text-white"
            >
              Personalize This Birthday Link
            </h3>
            <p className="text-xs text-white/65">
              Customize his name, birthday letter, and cover photo—then share the link with friends.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customize dialog"
            className="p-2 rounded-lg text-white/65 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-[#060911] border border-white/10 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-white">
            <span className="inline-flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
              Shareable Birthday Link
            </span>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white/10 border border-white/15 rounded-md hover:border-[#F5C451] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy Link
                </>
              )}
            </button>
          </div>
          <p className="font-mono text-xs text-white/65 break-all">{shareUrl}</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/85 mb-1.5">
                Elder Brother's Name
              </label>
              <input
                type="text"
                required
                maxLength={BLUEPRINT_LIMITS.brotherNameMax}
                value={brotherName}
                onChange={(e) => setBrotherName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white/85 mb-1.5">
                Signed From (Your Name)
              </label>
              <input
                type="text"
                required
                maxLength={BLUEPRINT_LIMITS.senderNameMax}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-white/85 mb-1.5">
                Birthday Date &amp; Time (YYYY-MM-DDTHH:mm:ss)
              </label>
              <input
                type="text"
                required
                maxLength={BLUEPRINT_LIMITS.birthdayIsoMax}
                value={birthdayIso}
                onChange={(e) => setBirthdayIso(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-white/85 mb-1.5">
                Card Headline
              </label>
              <input
                type="text"
                required
                maxLength={BLUEPRINT_LIMITS.cardHeadlineMax}
                value={cardHeadline}
                onChange={(e) => setCardHeadline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85 mb-1.5">
              Hero Introduction
            </label>
            <textarea
              required
              rows={2}
              maxLength={BLUEPRINT_LIMITS.heroSubtitleMax}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85 mb-1.5">
              Personal Digital Card Letter
            </label>
            <textarea
              required
              rows={5}
              maxLength={BLUEPRINT_LIMITS.cardMessageMax}
              value={cardMessage}
              onChange={(e) => setCardMessage(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85 mb-1.5">
              Postscript (P.S.)
            </label>
            <input
              type="text"
              maxLength={BLUEPRINT_LIMITS.cardPostscriptMax}
              value={cardPostscript}
              onChange={(e) => setCardPostscript(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-white/85 mb-1.5">
              Cover Portrait URL
            </label>
            <input
              type="text"
              required
              maxLength={BLUEPRINT_LIMITS.photoUrlMax}
              value={coverPhotoUrl}
              onChange={(e) => setCoverPhotoUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PRESET_IMAGE_ASSETS.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setCoverPhotoUrl(preset.url)}
                  className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/15 text-white/75 hover:text-white"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-red-400">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
            {!user ? (
              <button
                type="button"
                onClick={() => void onRequireSignIn()}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5C451] hover:underline"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                Sign in with Google to save changes
              </button>
            ) : (
              <span className="text-xs text-white/65">
                Signed in as {user.email}
              </span>
            )}

            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-white/70 hover:text-white min-h-[40px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 text-xs font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] disabled:opacity-50 transition-colors min-h-[40px]"
              >
                {saving
                  ? 'Publishing...'
                  : user
                  ? 'Save & Publish Link'
                  : 'Sign In & Save'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
