export type Language = 'en' | 'mr';

export interface StoryFrame {
  id: string;
  title: string;
  subtitle: string;
  photo: string;
}

export type ProgrammeIconKey = 'drinks' | 'entrance' | 'toast' | 'dinner' | 'music';

export interface InviteEvent {
  icon: ProgrammeIconKey;
  time: string;
  title: string;
}

export interface InviteContent {
  meta: {
    pageTitle: string;
    description: string;
  };
  ui: {
    loading: string;
    initials: string;
    tapToEnter: string;
    languageLabel: string;
    switchToLanguage: string;
    muteAudio: string;
    unmuteAudio: string;
    scrollCue: string;
  };
  hero: {
    eyebrow: string;
    groom: string;
    bride: string;
    ampersand: string;
    subtitle: string;
    date: string;
    time: string;
    venue: string;
    city: string;
  };
  invitation: {
    heading: string;
    hosts: string;
    message: string;
    familyNote: string;
  };
  story: {
    frames: StoryFrame[];
  };
  dateSection: {
    heading: string;
    pourCta: string;
    pouredLabel: string;
    revealedAnnouncement: string;
    eventIsoDate: string;
    countdownLabels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    celebrationBegun: string;
  };
  schedule: {
    heading: string;
    items: InviteEvent[];
  };
  venueSection: {
    heading: string;
    name: string;
    address: string;
    city: string;
    dressCodeLabel: string;
    dressCode: string;
    swatchLabels: {
      navy: string;
      emerald: string;
      wine: string;
    };
    mapCta: string;
    icsCta: string;
    googleCalendarCta: string;
    inAppNote: string;
    icsTitle: string;
    icsDescription: string;
    icsStartUtc: string;
    icsEndUtc: string;
  };
  rsvp: {
    heading: string;
    note: string;
    nameLabel: string;
    namePlaceholder: string;
    nameRequiredError: string;
    guestsLabel: string;
    acceptCta: string;
    declineCta: string;
    acceptMessageTemplate: (name: string, guests: number) => string;
    declineMessageTemplate: (name: string) => string;
  };
  closing: {
    message: string;
    families: string;
    watchAgainCta: string;
  };
}

export const INVITE_LINKS = {
  mapsUrl: 'https://maps.google.com/?q=The+Grand+Ballroom+Pune',
  whatsappNumber: '919800000000',
  calendarUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Wedding+Reception&dates=20270124T133000Z/20270124T173000Z&location=The+Grand+Ballroom,+Pune',
  musicUrl: '/audio/midnight-soiree.mp3',
} as const;

export const FIRST_SCREEN_IMAGES: readonly string[] = [
  '/images/arch-navy-backdrop.webp',
  '/images/chandelier.webp',
  '/images/velvet-curtain-left.webp',
  '/images/wax-seal.webp',
] as const;

export const INVITE_IMAGES = {
  archNavyBackdrop: '/images/arch-navy-backdrop.webp',
  emeraldFrameBackdrop: '/images/emerald-frame-backdrop.webp',
  ballroomPortalBackdrop: '/images/ballroom-portal-backdrop.webp',
  wineVelvetBackdrop: '/images/wine-velvet-backdrop.webp',
  entranceStairsNight: '/images/entrance-stairs-night.webp',
  starryTerraceBackdrop: '/images/starry-terrace-backdrop.webp',
  velvetCurtainLeft: '/images/velvet-curtain-left.webp',
  waxSeal: '/images/wax-seal.webp',
  chandelier: '/images/chandelier.webp',
  archFrame: '/images/arch-frame.webp',
  champagneCoupe: '/images/champagne-coupe.webp',
  champagneBottle: '/images/champagne-bottle.webp',
  decoCorner: '/images/deco-corner.webp',
  floralArrangement: '/images/floral-arrangement.webp',
} as const;

export const INVITE_CONTENT: Record<Language, InviteContent> = {
  en: {
    meta: {
      pageTitle: 'The Midnight Soirée — Reception Invitation',
      description:
        'You are cordially invited to the Wedding Reception of Aarav & Meera.',
    },
    ui: {
      loading: 'Preparing your invitation',
      initials: 'A & M',
      tapToEnter: 'Tap to Enter',
      languageLabel: 'मराठी',
      switchToLanguage: 'Switch language to Marathi',
      muteAudio: 'Mute background music',
      unmuteAudio: 'Play background music',
      scrollCue: 'Scroll to explore',
    },
    hero: {
      eyebrow: 'Wedding Reception',
      groom: 'Aarav',
      bride: 'Meera',
      ampersand: '&',
      subtitle: 'request the pleasure of your company',
      date: 'Sunday, 24 January 2027',
      time: '7:00 PM Onwards',
      venue: 'The Grand Ballroom',
      city: 'Pune',
    },
    invitation: {
      heading: 'With Warmth & Joy',
      hosts: 'Together with our families',
      message:
        'We request the honour of your gracious presence at an evening of dinner, music, and celebration as we begin our new chapter together.',
      familyNote: 'Your blessings and company mean the world to us.',
    },
    story: {
      frames: [
        {
          id: 'promise',
          title: 'The Promise',
          subtitle: 'Engagement',
          photo: '/photos/promise.webp',
        },
        {
          id: 'vows',
          title: 'The Vows',
          subtitle: 'Wedding',
          photo: '/photos/vows.webp',
        },
        {
          id: 'celebration',
          title: 'The Celebration',
          subtitle: 'Today',
          photo: '/photos/celebration.webp',
        },
      ],
    },
    dateSection: {
      heading: 'Raise a toast to reveal the date',
      pourCta: 'Tap to Pour',
      pouredLabel: 'The Evening Is Set',
      revealedAnnouncement:
        'The reception date is revealed: Sunday, 24 January 2027 at 7:00 PM.',
      eventIsoDate: '2027-01-24T19:00:00+05:30',
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Mins',
        seconds: 'Secs',
      },
      celebrationBegun: 'The celebration has begun',
    },
    schedule: {
      heading: 'The Evening',
      items: [
        {
          icon: 'drinks',
          time: '7:00 PM',
          title: 'Welcome drinks',
        },
        {
          icon: 'entrance',
          time: '7:45 PM',
          title: 'Grand entrance',
        },
        {
          icon: 'toast',
          time: '8:15 PM',
          title: 'Cake and toast',
        },
        {
          icon: 'dinner',
          time: '8:45 PM',
          title: 'Dinner',
        },
        {
          icon: 'music',
          time: '9:30 PM',
          title: 'Music and dancing',
        },
      ],
    },
    venueSection: {
      heading: 'The Venue',
      name: 'The Grand Ballroom',
      address: '14 Heritage Avenue, Koregaon Park',
      city: 'Pune, Maharashtra 411001',
      dressCodeLabel: 'Dress Code',
      dressCode: 'Black tie / Indo-western',
      swatchLabels: {
        navy: 'Midnight Navy',
        emerald: 'Emerald',
        wine: 'Wine',
      },
      mapCta: 'Open in Maps',
      icsCta: 'Add to Calendar',
      googleCalendarCta: 'Open in Google Calendar',
      inAppNote: 'If your in-app browser blocks downloads, use Google Calendar.',
      icsTitle: 'Wedding Reception — Aarav & Meera',
      icsDescription: 'The Midnight Soirée Wedding Reception',
      icsStartUtc: '20270124T133000Z',
      icsEndUtc: '20270124T173000Z',
    },
    rsvp: {
      heading: 'Kindly Reply',
      note: 'Please share your confirmation so we may welcome you warmly.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your full name',
      nameRequiredError: 'Please enter your name first.',
      guestsLabel: 'Number of Guests',
      acceptCta: 'Joyfully Accept',
      declineCta: 'Regretfully Decline',
      acceptMessageTemplate: (name: string, guests: number) =>
        `Hello! ${name} here. We joyfully accept the invitation to Aarav & Meera's Reception (${guests} ${guests === 1 ? 'guest' : 'guests'}).`,
      declineMessageTemplate: (name: string) =>
        `Hello! ${name} here. We regretfully decline the invitation to Aarav & Meera's Reception, and send our warmest wishes.`,
    },
    closing: {
      message: 'We look forward to celebrating with you',
      families: 'With warmth from the Sharma & Kulkarni Families',
      watchAgainCta: 'Watch again',
    },
  },
  mr: {
    meta: {
      pageTitle: 'स्वागत समारंभ — निमंत्रण पत्रिका',
      description: 'आरव आणि मीरा यांच्या शुभविवाह स्वागत समारंभाचे स्नेहपूर्ण निमंत्रण.',
    },
    ui: {
      loading: 'निमंत्रण पत्रिका तयार होत आहे',
      initials: 'आ & मी',
      tapToEnter: 'प्रवेश करण्यासाठी स्पर्श करा',
      languageLabel: 'EN',
      switchToLanguage: 'इंग्रजी भाषा निवडा',
      muteAudio: 'पार्श्वसंगीत बंद करा',
      unmuteAudio: 'पार्श्वसंगीत सुरू करा',
      scrollCue: 'पुढे पहा',
    },
    hero: {
      eyebrow: 'शुभविवाह स्वागत समारंभ',
      groom: 'आरव',
      bride: 'मीरा',
      ampersand: 'आणि',
      subtitle: 'आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे',
      date: 'रविवार, २४ जानेवारी २०२७',
      time: 'सायंकाळी ७:०० वाजता',
      venue: 'द ग्रँड बॉलरूम',
      city: 'पुणे',
    },
    invitation: {
      heading: 'सस्नेह निमंत्रण',
      hosts: 'आपल्या कुटुंबीयांच्या समवेत',
      message:
        'आमच्या नवजीवनाच्या सुंदर सुरुवातीनिमित्त आयोजित स्वागत समारंभास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.',
      familyNote: 'आपले आशीर्वाद आणि सान्निध्य आमच्यासाठी अमूल्य आहे.',
    },
    story: {
      frames: [
        {
          id: 'promise',
          title: 'साखरपुडा',
          subtitle: 'शुभ संकल्प',
          photo: '/photos/promise.webp',
        },
        {
          id: 'vows',
          title: 'सप्तपदी',
          subtitle: 'शुभविवाह',
          photo: '/photos/vows.webp',
        },
        {
          id: 'celebration',
          title: 'स्वागत सोहळा',
          subtitle: 'आजची सायंकाळ',
          photo: '/photos/celebration.webp',
        },
      ],
    },
    dateSection: {
      heading: 'शुभ तारीख पाहण्यासाठी टोस्ट उंचवा',
      pourCta: 'ओतण्यासाठी स्पर्श करा',
      pouredLabel: 'शुभमुहूर्त निश्चित',
      revealedAnnouncement:
        'स्वागत समारंभाची तारीख: रविवार, २४ जानेवारी २०२७, सायंकाळी ७:०० वाजता.',
      eventIsoDate: '2027-01-24T19:00:00+05:30',
      countdownLabels: {
        days: 'दिवस',
        hours: 'तास',
        minutes: 'मिनिटे',
        seconds: 'सेकंद',
      },
      celebrationBegun: 'सोहळा सुरू झाला आहे',
    },
    schedule: {
      heading: 'संध्याकाळचा कार्यक्रम',
      items: [
        {
          icon: 'drinks',
          time: 'सायंकाळी ७:००',
          title: 'स्वागत पेय',
        },
        {
          icon: 'entrance',
          time: 'सायंकाळी ७:४५',
          title: 'शाही आगमन',
        },
        {
          icon: 'toast',
          time: 'रात्री ८:१५',
          title: 'केक व शुभेच्छा',
        },
        {
          icon: 'dinner',
          time: 'रात्री ८:४५',
          title: 'स्नेहभोजन',
        },
        {
          icon: 'music',
          time: 'रात्री ९:३०',
          title: 'संगीत व नृत्य',
        },
      ],
    },
    venueSection: {
      heading: 'समारंभ स्थळ',
      name: 'द ग्रँड बॉलरूम',
      address: '१४ हेरिटेज अव्हेन्यू, कोरेगाव पार्क',
      city: 'पुणे, महाराष्ट्र ४११००१',
      dressCodeLabel: 'वेशभूषा',
      dressCode: 'ब्लॅक टाय / इंडो-वेस्टर्न',
      swatchLabels: {
        navy: 'गडद निळा',
        emerald: 'पाचू हिरवा',
        wine: 'वाईन',
      },
      mapCta: 'नकाशावर पहा',
      icsCta: 'कॅलेंडरमध्ये जतन करा',
      googleCalendarCta: 'गुगल कॅलेंडरमध्ये उघडा',
      inAppNote: 'अ‍ॅपमधील ब्राउझर डाउनलोड थांबवत असल्यास गुगल कॅलेंडर वापरा.',
      icsTitle: 'शुभविवाह स्वागत समारंभ — आरव आणि मीरा',
      icsDescription: 'स्वागत समारंभ निमंत्रण',
      icsStartUtc: '20270124T133000Z',
      icsEndUtc: '20270124T173000Z',
    },
    rsvp: {
      heading: 'उपस्थिती कळवा',
      note: 'आपल्या स्वागताची योग्य व्यवस्था करण्यासाठी कृपया उपस्थिती कळवावी.',
      nameLabel: 'आपले नाव',
      namePlaceholder: 'येथे आपले पूर्ण नाव लिहा',
      nameRequiredError: 'कृपया प्रथम आपले नाव प्रविष्ट करा.',
      guestsLabel: 'पाहुण्यांची संख्या',
      acceptCta: 'आनंदाने येऊ',
      declineCta: 'क्षमस्व, उपस्थित राहता येणार नाही',
      acceptMessageTemplate: (name: string, guests: number) =>
        `नमस्कार! मी ${name}. आरव आणि मीरा यांच्या स्वागत समारंभास आम्ही आनंदाने उपस्थित राहू (एकूण ${guests} जण).`,
      declineMessageTemplate: (name: string) =>
        `नमस्कार! मी ${name}. अपरिहार्य कारणास्तव आम्हाला स्वागत समारंभास उपस्थित राहता येणार नाही. नवदाम्पत्यास मनापासून शुभेच्छा!`,
    },
    closing: {
      message: 'आपल्या स्नेहपूर्ण उपस्थितीची आम्ही आतुरतेने वाट पाहत आहोत',
      families: 'शर्मा आणि कुलकर्णी परिवार',
      watchAgainCta: 'पुन्हा पहा',
    },
  },
};
