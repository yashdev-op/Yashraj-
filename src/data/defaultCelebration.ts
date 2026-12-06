import { CelebrationData, GuestbookEntryItem, PhotoMemoryItem } from '../types/birthday';

export const DEFAULT_CELEBRATION_ID = 'twenty';

export const PRESET_IMAGE_ASSETS = [
  {
    label: 'Golden Hour Overlook',
    url: '/assets/aistudio/aesthetic_9eee33ad.jpeg',
  },
  {
    label: 'Brothers Selfie',
    url: '/assets/aistudio/me_and_bhaiya_81217413.jpeg',
  },
  {
    label: 'Sikkim Mountains',
    url: '/assets/aistudio/sikkim_bhaiya_pic_e67f72c6.jpeg',
  },
  {
    label: 'Riverside View',
    url: '/assets/aistudio/bhaiya_river_2e55f567.jpeg',
  },
  {
    label: 'Alan Turing Block Award',
    url: '/assets/aistudio/award_654f85a4.jpeg',
  },
];

export const DEFAULT_CELEBRATION: CelebrationData = {
  brotherName: 'Aryan Dev',
  senderName: 'Your Younger Brother',
  turningAge: 20,
  birthdayIso: '2026-12-07T00:00:00',
  heroSubtitle:
    'May God bless you with endless happiness, good health, wisdom, and favor in everything you step into. Wishing you the very best of luck as you turn 20 on December 7, 2026—may every path ahead open brightly for you.',
  cardHeadline: 'Happy 20th Birthday, Aryan Dev',
  cardMessage:
    'Twenty years ago on December 7th, the world became a whole lot warmer, brighter, and kinder—and I received the greatest gift of my life: getting to call you my elder brother.\n\nFrom our childhood laughs to every trip, selfie, and quiet late-night conversation, you have always been my shelter, my biggest example, and the person I look up to most. Thank you for always looking out for me, guiding me patiently, and showing up with so much love even when life gets busy.\n\nOn your 20th birthday, my heartfelt wish and prayer for you is simple: may God shower you with endless happiness, unshakable health, peace in your heart, and divine favor in every door you knock on. May every laugh come easier, every worry grow lighter, and every dream you carry unfold brighter than you ever imagined.\n\nWatching how relentlessly you have been preparing for GATE—early mornings, mock tests, and zero shortcuts—makes me prouder than words can ever say. Trust your hard work, stay calm, enjoy turning 20 to the fullest today, and know that whether in big victories or quiet days, I love you endlessly and will always be cheering in your corner.',
  cardPostscript:
    'P.S. I am endlessly proud to be your brother—first slice of cake is yours, and our next big celebration trip is on me.',
  coverPhotoUrl: '/assets/aistudio/aesthetic_9eee33ad.jpeg',
  isPublished: true,
  ownerId: 'system_default',
};

export const DEFAULT_GALLERY_PHOTOS: PhotoMemoryItem[] = [
  {
    id: 'photo_river_horizon',
    title: 'Quiet Horizon by the River',
    caption:
      'Calm water, open fields, and a moment to breathe it all in—no rush, just taking in the stillness and thinking big about what comes next.',
    imageUrl: '/assets/aistudio/bhaiya_river_2e55f567.jpeg',
    year: '2025',
    location: 'Riverside Retreat',
    category: 'Adventures',
    aspect: 'wide',
    objectPosition: 'center',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_me_and_bhaiya',
    title: 'You & Me · Brothers Forever',
    caption:
      'Through every season, every laugh, and every long walk—having an elder brother like you right beside me is the biggest blessing.',
    imageUrl: '/assets/aistudio/me_and_bhaiya_81217413.jpeg',
    year: '2024',
    location: 'Together',
    category: 'Family',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_sikkim_hills',
    title: 'Arms Wide Open in Sikkim',
    caption:
      'Misty mountain bends, prayer flags fluttering in the breeze, and pure freedom on the open Sikkim road.',
    imageUrl: '/assets/aistudio/sikkim_bhaiya_pic_e67f72c6.jpeg',
    year: '2024',
    location: 'Sikkim Hills',
    category: 'Adventures',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_aesthetic_overlook',
    title: 'Golden Light on the Stone Wall',
    caption:
      'Composed, focused, and always looking toward the next horizon—one of your sharpest frames yet.',
    imageUrl: '/assets/aistudio/aesthetic_9eee33ad.jpeg',
    year: '2025',
    location: 'Heritage Overlook',
    category: 'Adventures',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_with_duggu',
    title: 'Hand in Hand with Duggu',
    caption:
      'Even on crowded festival mornings at the ground, your gentle patience with Duggu says everything about the kind of brother you are.',
    imageUrl: '/assets/aistudio/bhaiya_with_duggu_3f0d1417.jpeg',
    year: '2024',
    location: 'St. Anthony Ground',
    category: 'Family',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_win_award_stage',
    title: '2nd Place · Architecture Teardown',
    caption:
      'Receiving the award plaque right inside the lab after standing out in the competition—hard work always finds the spotlight.',
    imageUrl: '/assets/aistudio/bhaiya_win_award_6602a8fd.jpeg',
    year: '2025',
    location: 'CGC University Mohali',
    category: 'Milestones',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_alan_turing_award',
    title: 'Pride at Alan Turing Block',
    caption:
      'Holding that trophy outside the Alan Turing Block—proof that late nights and relentless curiosity always pay off.',
    imageUrl: '/assets/aistudio/award_654f85a4.jpeg',
    year: '2025',
    location: 'Alan Turing Block',
    category: 'Milestones',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_award_winning_gold',
    title: 'Another Trophy in the Bag',
    caption:
      'Calm smile, gold medallion plaque in hand, and plenty more victories waiting ahead in your twenties.',
    imageUrl: '/assets/aistudio/bhaiya_award_winning_d033fdf3.jpeg',
    year: '2025',
    location: 'CGC Campus',
    category: 'Milestones',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_kv_uniform',
    title: 'Kendriya Vidyalaya Days',
    caption:
      'Where the discipline and big dreams began—throwback to the iconic KV uniform by the lakeside.',
    imageUrl: '/assets/aistudio/bhaiya_kv_dress_8f98dbf2.jpeg',
    year: 'School Days',
    location: 'Lakeside Park',
    category: 'Milestones',
    aspect: 'standard',
    objectPosition: 'top',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'photo_cute_childhood',
    title: 'Throwback · Little Aryan',
    caption:
      'From this tiny curious smile in teal to turning twenty—same bright eyes, bigger dreams every single year.',
    imageUrl: '/assets/aistudio/bhaiya_cute_pic__870a428a.jpeg',
    year: 'Childhood',
    location: 'Family Album',
    category: 'Family',
    aspect: 'standard',
    objectPosition: 'center',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
  {
    id: 'default_memory_2026',
    title: 'Chapter Twenty & The GATE Grind',
    caption:
      'December 7, 2006 to December 7, 2026. Turning 20 right in the middle of intense GATE prep—proof that discipline and heart always win.',
    year: '2026',
    location: 'Dec 7 Milestone',
    category: 'Milestones',
    isTypographicCard: true,
    quoteExcerpt: '“Small daily revisions, steady nerve, and unstoppable belief—your best rank and best decade start now.”',
    isPublic: true,
    ownerId: 'system_default',
    isDefault: true,
  },
];

export const DEFAULT_GUESTBOOK_NOTES: GuestbookEntryItem[] = [
  {
    id: 'sample_wish_1',
    authorId: 'sample_1',
    authorName: 'Rohan Mehta',
    relationship: 'College Roommate',
    message:
      'Happy 20th! Still don’t know how you pull off 8 AM lectures after jamming until 2 AM, but here’s to an unforgettable decade ahead.',
    favoriteMemory: 'Surviving exam week on midnight maggi and terrible playlists.',
    isPublic: true,
    createdAtMs: Date.UTC(2026, 11, 3, 18, 30),
    isDefault: true,
  },
  {
    id: 'sample_wish_2',
    authorId: 'sample_2',
    authorName: 'Ananya & Kabir',
    relationship: 'Childhood Friends',
    message:
      'No longer a teenager! Thank you for always organizing every trip and making sure everyone gets home safe. Celebrate huge on the 7th!',
    favoriteMemory: 'Getting lost looking for that coastal cliffside viewpoint.',
    isPublic: true,
    createdAtMs: Date.UTC(2026, 11, 4, 10, 15),
    isDefault: true,
  },
];
