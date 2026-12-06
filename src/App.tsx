import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  ArrowDown,
  Camera,
  Check,
  Copy,
  Crown,
  DoorOpen,
  LogOut,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { BirthdayMelodyButton } from './components/BirthdayMelodyButton';
import { CelebrationAmbience } from './components/CelebrationAmbience';
import { CustomizeModal } from './components/CustomizeModal';
import { CountdownClock } from './components/CountdownClock';
import { DigitalCard } from './components/DigitalCard';
import { DoorwayEntrance } from './components/DoorwayEntrance';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GateMissionSection } from './components/GateMissionSection';
import { Guestbook } from './components/Guestbook';
import { PhotoGallery } from './components/PhotoGallery';
import { RoyalFireworksOverlay } from './components/RoyalFireworksOverlay';
import { SurpriseBox } from './components/SurpriseBox';
import { TopBar } from './components/TopBar';
import { useBirthdayMelody } from './hooks/useBirthdayMelody';
import { triggerRoyalFireworks, useFireworksCountdown } from './lib/fireworksShow';
import {
  DEFAULT_CELEBRATION,
  DEFAULT_CELEBRATION_ID,
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_GUESTBOOK_NOTES,
} from './data/defaultCelebration';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './lib/firebase';
import {
  CelebrationData,
  GalleryCategory,
  GuestbookEntryItem,
  PhotoMemoryItem,
} from './types/birthday';

function resolveInitialCelebrationId(): string {
  const params = new URLSearchParams(window.location.search);
  const candidate = params.get('c')?.trim() || '';
  if (candidate && /^[a-zA-Z0-9_-]{1,128}$/.test(candidate)) {
    return candidate;
  }
  return DEFAULT_CELEBRATION_ID;
}

function timestampToMs(value: unknown): number {
  if (value instanceof Timestamp) {
    return value.toMillis();
  }
  if (
    value &&
    typeof value === 'object' &&
    'seconds' in value &&
    typeof (value as { seconds: unknown }).seconds === 'number'
  ) {
    return (value as { seconds: number }).seconds * 1000;
  }
  return Date.now();
}

function BirthdayAppContent() {
  const [celebrationId, setCelebrationId] = useState<string>(resolveInitialCelebrationId);
  const [doorwayEntered, setDoorwayEntered] = useState(false);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [celebration, setCelebration] = useState<CelebrationData>(DEFAULT_CELEBRATION);
  const [celebrationExistsInDb, setCelebrationExistsInDb] = useState(false);

  const {
    isPlaying: isMelodyPlaying,
    currentSong,
    startMelody,
    stopMelody,
    toggleMelody,
    nextSong,
  } = useBirthdayMelody();

  const [dbPhotos, setDbPhotos] = useState<PhotoMemoryItem[]>([]);
  const [photosLoading, setPhotosLoading] = useState(true);

  const [dbGuestbook, setDbGuestbook] = useState<GuestbookEntryItem[]>([]);
  const [guestbookLoading, setGuestbookLoading] = useState(true);

  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const guestNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const path = `celebrations/${celebrationId}`;
    const docRef = doc(db, 'celebrations', celebrationId);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setCelebrationExistsInDb(true);
          const rawCover = String(data.coverPhotoUrl || DEFAULT_CELEBRATION.coverPhotoUrl);
          const resolvedCover =
            rawCover === '/src/assets/images/hero_brother_portrait_1796449833065.jpg'
              ? DEFAULT_CELEBRATION.coverPhotoUrl
              : rawCover;
          setCelebration({
            brotherName: String(data.brotherName || DEFAULT_CELEBRATION.brotherName),
            senderName: String(data.senderName || DEFAULT_CELEBRATION.senderName),
            turningAge:
              typeof data.turningAge === 'number'
                ? data.turningAge
                : DEFAULT_CELEBRATION.turningAge,
            birthdayIso: String(data.birthdayIso || DEFAULT_CELEBRATION.birthdayIso),
            heroSubtitle: String(data.heroSubtitle || DEFAULT_CELEBRATION.heroSubtitle),
            cardHeadline: String(data.cardHeadline || DEFAULT_CELEBRATION.cardHeadline),
            cardMessage: String(data.cardMessage || DEFAULT_CELEBRATION.cardMessage),
            cardPostscript: String(data.cardPostscript ?? DEFAULT_CELEBRATION.cardPostscript),
            coverPhotoUrl: resolvedCover,
            isPublished: Boolean(data.isPublished),
            ownerId: String(data.ownerId || ''),
          });
          setHeroImgFailed(false);
        } else {
          setCelebrationExistsInDb(false);
          setCelebration(DEFAULT_CELEBRATION);
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.GET, path);
      }
    );

    return unsubscribe;
  }, [authReady, celebrationId]);

  useEffect(() => {
    if (!authReady) return;
    setPhotosLoading(true);
    const path = `celebrations/${celebrationId}/photos`;
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: PhotoMemoryItem[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            title: String(data.title || 'Favorite Moment'),
            caption: String(data.caption || ''),
            imageUrl: String(data.imageUrl || ''),
            year: String(data.year || '2026'),
            location: String(data.location || ''),
            category: (data.category as GalleryCategory) || 'Adventures',
            aspect: 'standard',
            isPublic: Boolean(data.isPublic),
            ownerId: String(data.ownerId || ''),
          };
        });
        setDbPhotos(items);
        setPhotosLoading(false);
      },
      (error) => {
        setPhotosLoading(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [authReady, celebrationId]);

  useEffect(() => {
    if (!authReady) return;
    setGuestbookLoading(true);
    const path = `celebrations/${celebrationId}/guestbook`;
    const q = query(
      collection(db, path),
      where('isPublic', '==', true),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: GuestbookEntryItem[] = snapshot.docs
          .map((docSnap) => {
            const data = docSnap.data();
            return {
              id: docSnap.id,
              authorId: String(data.authorId || ''),
              authorName: String(data.authorName || 'Friend'),
              relationship: String(data.relationship || 'Friend'),
              message: String(data.message || ''),
              favoriteMemory: String(data.favoriteMemory || ''),
              isPublic: Boolean(data.isPublic),
              createdAtMs: timestampToMs(data.createdAt),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);

        setDbGuestbook(items);
        setGuestbookLoading(false);
      },
      (error) => {
        setGuestbookLoading(false);
        handleFirestoreError(error, OperationType.LIST, path);
      }
    );

    return unsubscribe;
  }, [authReady, celebrationId]);

  const handleRequireSignIn = useCallback(async (): Promise<User | null> => {
    setAuthMessage(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Sign-in was cancelled.';
      setAuthMessage(message);
      return null;
    }
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleSwitchCelebrationId = (newId: string) => {
    const url = new URL(window.location.href);
    if (newId === DEFAULT_CELEBRATION_ID) {
      url.searchParams.delete('c');
    } else {
      url.searchParams.set('c', newId);
    }
    window.history.replaceState({}, '', url.toString());
    setCelebrationId(newId);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCustomizeOpen(true);
    }
  };

  const handleSignGuestbookNav = () => {
    const section = document.getElementById('guestbook');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        guestNameInputRef.current?.focus();
      }, 450);
    }
  };

  const handleReplayDoorway = () => {
    stopMelody();
    window.scrollTo({ top: 0, behavior: 'auto' });
    setDoorwayEntered(false);
  };

  const isAdmin = Boolean(
    user?.email && user.email === ADMIN_EMAIL && user.emailVerified
  );
  const canEditCurrent = Boolean(
    user && (!celebrationExistsInDb || celebration.ownerId === user.uid || isAdmin)
  );

  const allPhotos = useMemo(() => {
    return [...dbPhotos, ...DEFAULT_GALLERY_PHOTOS];
  }, [dbPhotos]);

  const guestbookEntries = useMemo(() => {
    if (dbGuestbook.length > 0) return dbGuestbook;
    return DEFAULT_GUESTBOOK_NOTES;
  }, [dbGuestbook]);

  const spotlightPhotos = useMemo(() => {
    return [
      {
        src: celebration.coverPhotoUrl,
        label: 'Golden Hour',
        caption: '7 Dec 2006 — 7 Dec 2026',
      },
      {
        src: '/assets/aistudio/sikkim_bhaiya_pic_e67f72c6.jpeg',
        label: 'Sikkim Hills',
        caption: 'Mountains & Freedom',
      },
      {
        src: '/assets/aistudio/award_654f85a4.jpeg',
        label: 'Turing Block',
        caption: '2nd Place Trophy',
      },
      {
        src: '/assets/aistudio/me_and_bhaiya_81217413.jpeg',
        label: 'Brothers',
        caption: 'Always Together',
      },
    ];
  }, [celebration.coverPhotoUrl]);

  useEffect(() => {
    if (!doorwayEntered) return;
    const interval = window.setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % spotlightPhotos.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [doorwayEntered, spotlightPhotos.length]);

  const activeSpotlight = spotlightPhotos[spotlightIndex] ?? spotlightPhotos[0];

  const fireworksSecondsLeft = useFireworksCountdown();

  const handleLaunchHeroFireworks = () => {
    triggerRoyalFireworks(10000);
  };

  const handleEnterFromDoorway = () => {
    setDoorwayEntered(true);
    window.setTimeout(() => {
      triggerRoyalFireworks(10000);
    }, 120);
  };

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-[#060911] text-[#F4F1EA]">
      <CelebrationAmbience />
      <RoyalFireworksOverlay />

      {!doorwayEntered && (
        <DoorwayEntrance
          brotherName={celebration.brotherName}
          turningAge={celebration.turningAge}
          onOpenDoorStart={startMelody}
          onEnterCelebration={handleEnterFromDoorway}
        />
      )}

      <TopBar onSignGuestbookClick={handleSignGuestbookNav} />

      <main className="relative z-10 flex-1">
        {/* Hero Split with Ambient Gold Glow & Interactive Royal Portrait Showcase */}
        <section className="relative overflow-hidden max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-1/4 w-[440px] h-[440px] rounded-full bg-[#F5C451]/14 blur-3xl -z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-[#B91C1C]/12 blur-3xl -z-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#F5C451]">
                  <Crown className="w-3.5 h-3.5 text-[#F5C451]" aria-hidden="true" />
                  <span>Born 7 December 2006</span>
                  <span aria-hidden="true">·</span>
                  <span>Turning {celebration.turningAge} on 7 December 2026</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white border-[#141313] leading-[1.06] headline-balance">
                  Twenty Years of{' '}
                  <span className="bg-gradient-to-r from-[#FFF6D6] via-[#F5C451] to-[#E2A832] bg-clip-text text-transparent">
                    {celebration.brotherName}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                  {celebration.heroSubtitle}
                </p>

                {authMessage && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {authMessage}
                  </p>
                )}
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#digital-card"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-gradient-to-r from-[#F5C451] via-[#FDE68A] to-[#D99B26] text-[#140A05] rounded-xl shadow-[0_0_32px_rgba(245,196,81,0.35)] hover:shadow-[0_0_48px_rgba(245,196,81,0.55)] hover:scale-[1.02] transition-all whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Open Birthday Card
                    <ArrowDown className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleLaunchHeroFireworks}
                    className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
                      fireworksSecondsLeft > 0
                        ? 'text-[#140A05] bg-[#F5C451] border-[#FFFBEB]/60 shadow-[0_0_28px_rgba(245,196,81,0.5)]'
                        : 'text-[#FCE38A] bg-[#F5C451]/10 border-[#F5C451]/45 hover:bg-[#F5C451]/20'
                    }`}
                  >
                    <Sparkles
                      className={`w-4 h-4 ${
                        fireworksSecondsLeft > 0 ? 'text-[#140A05]' : 'text-[#F5C451]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="tabular-nums">
                      {fireworksSecondsLeft > 0
                        ? `Fireworks · ${fireworksSecondsLeft}s`
                        : 'Fireworks (10s)'}
                    </span>
                  </button>

                  <BirthdayMelodyButton
                    isPlaying={isMelodyPlaying}
                    songLabel={currentSong.label}
                    onToggle={toggleMelody}
                    onNextSong={nextSong}
                  />

                  <button
                    type="button"
                    onClick={() => setCustomizeOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white bg-white/5 border border-white/15 rounded-xl hover:border-[#F5C451] transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
                    Personalize Link
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] rounded-xl"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
                        Share Link
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl border border-[#F5C451]/25 bg-[#0C1324]/80 p-3.5 shadow-[0_0_20px_rgba(245,196,81,0.05)]">
                    <span className="block font-mono text-lg font-bold text-[#F5C451] tabular-nums">
                      20
                    </span>
                    <span className="text-white/70">Years of Greatness</span>
                  </div>
                  <div className="rounded-xl border border-[#F5C451]/25 bg-[#0C1324]/80 p-3.5 shadow-[0_0_20px_rgba(245,196,81,0.05)]">
                    <span className="block font-mono text-lg font-bold text-[#F5C451] tabular-nums">
                      {Math.max(
                        0,
                        Math.floor(
                          (Date.now() - new Date('2006-12-07T00:00:00').getTime()) /
                            86400000
                        )
                      ).toLocaleString()}
                    </span>
                    <span className="text-white/70">Days Since Dec 7, 2006</span>
                  </div>
                  <div className="rounded-xl border border-[#F5C451]/25 bg-[#0C1324]/80 p-3.5 shadow-[0_0_20px_rgba(245,196,81,0.05)]">
                    <span className="block font-mono text-lg font-bold text-[#F5C451] tabular-nums">
                      100%
                    </span>
                    <span className="text-white/70">Prayers &amp; Blessings</span>
                  </div>
                  <div className="rounded-xl border border-[#F5C451]/25 bg-[#0C1324]/80 p-3.5 shadow-[0_0_20px_rgba(245,196,81,0.05)]">
                    <span className="block font-mono text-lg font-bold text-[#F5C451] tabular-nums">
                      {guestbookEntries.length}
                    </span>
                    <span className="text-white/70">Friends Wishes</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Multi-Photo Royal Spotlight Frame */}
            <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
              <div className="relative flex-1 min-h-[420px] aspect-[3/4] lg:aspect-auto w-full p-3 rounded-3xl bg-gradient-to-br from-[#F5C451]/55 via-[#881337]/35 to-[#F5C451]/30 shadow-[0_0_70px_rgba(245,196,81,0.22)]">
                <div className="relative h-full w-full rounded-2xl overflow-hidden bg-[#0C1324] border border-[#F5C451]/45">
                  {heroImgFailed ? (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-[#0F172A] to-[#080D1A] text-white/75">
                      <Camera className="w-8 h-8 text-[#F5C451]" aria-hidden="true" />
                      <p className="font-display text-lg text-white">
                        {celebration.brotherName} · Chapter 20
                      </p>
                    </div>
                  ) : (
                    <img
                      key={activeSpotlight.src}
                      src={activeSpotlight.src}
                      alt={`${celebration.brotherName} — ${activeSpotlight.label}`}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover object-top transition-opacity duration-500"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#060911] via-[#060911]/65 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-4">
                    <div className="flex items-end justify-between gap-4">
                      <div className="space-y-0.5">
                        <p className="font-display text-xl font-semibold text-white">
                          {celebration.brotherName}
                        </p>
                        <p className="text-xs text-[#FCE38A]/85 font-mono tabular-nums">
                          {activeSpotlight.caption}
                        </p>
                      </div>
                      <span className="font-mono text-3xl font-bold text-[#F5C451] tabular-nums">
                        20
                      </span>
                    </div>

                    {/* Interactive Thumbnail Strip */}
                    <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/15">
                      {spotlightPhotos.map((photo, idx) => {
                        const isSelected = idx === spotlightIndex;
                        return (
                          <button
                            key={photo.label}
                            type="button"
                            onClick={() => {
                              setHeroImgFailed(false);
                              setSpotlightIndex(idx);
                            }}
                            aria-label={`View ${photo.label} photo`}
                            className={`relative aspect-square rounded-lg overflow-hidden border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
                              isSelected
                                ? 'border-[#F5C451] ring-2 ring-[#F5C451]/40 scale-[1.03]'
                                : 'border-white/25 opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={photo.src}
                              alt={photo.label}
                              className="w-full h-full object-cover object-top"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Live Countdown Strip */}
        <CountdownClock
          birthdayIso={celebration.birthdayIso}
          brotherName={celebration.brotherName}
          turningAge={celebration.turningAge}
        />

        {/* Interactive Personalized Digital Card */}
        <DigitalCard
          celebration={celebration}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        {/* Dedicated GATE Preparation & Unconditional Support Section */}
        <GateMissionSection brotherName={celebration.brotherName} />

        {/* Curated Favorite Photos Gallery */}
        <PhotoGallery
          celebrationId={celebrationId}
          photos={allPhotos}
          loading={photosLoading}
          user={user}
          canEditGallery={canEditCurrent}
          onRequireSignIn={handleRequireSignIn}
        />

        {/* Interactive Birthday Surprise Box & Blessings */}
        <SurpriseBox brotherName={celebration.brotherName} />

        {/* Friends Guestbook */}
        <Guestbook
          celebrationId={celebrationId}
          brotherName={celebration.brotherName}
          entries={guestbookEntries}
          loading={guestbookLoading}
          user={user}
          isAdmin={isAdmin}
          nameInputRef={guestNameInputRef}
          onRequireSignIn={handleRequireSignIn}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#080D1A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-sm font-semibold text-[#F5C451]">
              Chapter Twenty
            </span>
            <span aria-hidden="true">·</span>
            <span>Made for {celebration.brotherName}'s 20th on Dec 7, 2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleReplayDoorway}
              className="inline-flex items-center gap-1.5 hover:text-[#F5C451] transition-colors whitespace-nowrap"
            >
              <DoorOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Replay Doorway
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="hover:text-[#F5C451] transition-colors whitespace-nowrap"
            >
              {copiedLink ? 'Link Copied' : 'Copy Share Link'}
            </button>

            {user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleRequireSignIn()}
                className="hover:text-[#F5C451] transition-colors whitespace-nowrap"
              >
                Owner Sign In
              </button>
            )}
          </div>
        </div>
      </footer>

      <CustomizeModal
        isOpen={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        celebrationId={celebrationId}
        celebrationExistsInDb={celebrationExistsInDb}
        celebration={celebration}
        user={user}
        canEditCurrent={canEditCurrent}
        onRequireSignIn={handleRequireSignIn}
        onSwitchCelebrationId={handleSwitchCelebrationId}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BirthdayAppContent />
    </ErrorBoundary>
  );
}
