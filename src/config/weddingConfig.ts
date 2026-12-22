export interface EventDetails {
  title: string
  tamilTitle: string
  date: string
  isoStart: string
  isoEnd: string
  time: string
  venueName: string
  address: string
  landmark: string
  mapQuery: string
  googleMapsUrl: string
  embedUrl: string
}

export interface WishEntry {
  id: string
  name: string
  message: string
  timestamp: string
}

export interface SceneMarker {
  id: string
  label: string
  shortLabel: string
  progress: number
}

export const WEDDING_CONFIG = {
  auspiciousSymbol: 'உ',
  tamilInvitationHeading: 'திருமண அழைப்பிதழ்',
  englishInvitationTag: 'A Traditional Tamil Hindu Wedding',
  sloka: 'ஸ்ரீ கணேசாய நமஹ · சுபமுகூர்த்தம்',

  bride: {
    name: 'Ananya Subramanian',
    firstName: 'Ananya',
    tamilName: 'அனன்யா சுப்பிரமணியன்',
    parents: 'Daughter of Smt. Meenakshi & Sri Subramanian Iyer',
  },

  groom: {
    name: 'Karthikeyan Sundaram',
    firstName: 'Karthikeyan',
    tamilName: 'கார்த்திகேயன் சுந்தரம்',
    parents: 'Son of Smt. Lakshmi & Sri Sundaram Natarajan',
  },

  hashtag: '#AnanyaWedsKarthikeyan',

  reception: {
    title: 'Reception',
    tamilTitle: 'வரவேற்பு விழா',
    date: 'Friday, 14th August 2026',
    isoStart: '20260814T183000',
    isoEnd: '20260814T213000',
    time: '6:30 PM Onwards',
    venueName: 'Sri Karpagambal Kalyana Mandapam',
    address: '42, Luz Church Road, Mylapore, Chennai, Tamil Nadu 600004',
    landmark: 'Near Kapaleeshwarar Temple Tank',
    mapQuery: 'Luz Church Road Mylapore Chennai Tamil Nadu 600004',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Luz+Church+Road+Mylapore+Chennai+Tamil+Nadu+600004',
    embedUrl:
      'https://maps.google.com/maps?q=Mylapore%20Kapaleeshwarar%20Temple%20Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed',
  } satisfies EventDetails,

  wedding: {
    title: 'Wedding Ceremony',
    tamilTitle: 'முகூர்த்த விழா',
    date: 'Saturday, 15th August 2026',
    isoStart: '20260815T073000',
    isoEnd: '20260815T103000',
    time: '7:30 AM – 8:45 AM (Simha Lagnam)',
    venueName: 'Sri Vadapalani Heritage Mahal',
    address: '108, Arcot Road, Vadapalani, Chennai, Tamil Nadu 600026',
    landmark: 'Opposite Heritage Banyan Courtyard',
    mapQuery: 'Arcot Road Vadapalani Chennai Tamil Nadu 600026',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Arcot+Road+Vadapalani+Chennai+Tamil+Nadu+600026',
    embedUrl:
      'https://maps.google.com/maps?q=Vadapalani%20Chennai%20Tamil%20Nadu&t=&z=15&ie=UTF8&iwloc=&output=embed',
  } satisfies EventDetails,

  // Separate venues flag — automatically displays both venue cards when true
  hasSeparateReceptionVenue: true,

  copy: {
    entrance: {
      eyebrow: 'Vanakkam · Warm Welcome',
      title: 'Ananya & Karthikeyan',
      subtitle: 'Together with our parents, we joyfully welcome you to step into our wedding celebration.',
      scrollHint: 'Scroll to enter the mandapam',
    },
    hall: {
      eyebrow: 'Scene 02 · Evening Reception',
      title: 'Into the Mandapam',
      subtitle:
        'Adorned with jasmine, marigold, and golden lamps, our families gather to welcome the groom to the evening stage.',
    },
    receptionDetails: {
      eyebrow: 'Scene 03 · வரவேற்பு விழா',
      title: 'Reception',
      note: 'Join us for traditional nadaswaram, warm hospitality, and festive South Indian dinner.',
    },
    vinayagar: {
      eyebrow: 'Scene 04 · Wedding Morning',
      title: 'Vinayagar Prayer',
      tamilTitle: 'விநாயகர் பூஜை',
      subtitle:
        'As morning sunlight graces the carved pillars, we seek Lord Vinayagar’s blessings with coconut, betel leaves, turmeric, and jasmine before the sacred vows.',
    },
    muhurtham: {
      eyebrow: 'Scene 05 · Sacred Muhurtham',
      title: 'The Sacred Knot',
      tamilTitle: 'திருமாங்கல்ய தாரணம்',
      subtitle:
        'Amidst Vedic chants, glowing agni, and a shower of rose and marigold petals, Karthikeyan ties the sacred thaali — uniting two souls and two families.',
      finaleTitle: 'Blessed & United',
      finaleSubtitle: 'May this auspicious beginning be filled with grace, warmth, and lifelong harmony.',
    },
    weddingDetails: {
      eyebrow: 'Scene 06 · முகூர்த்த விவரங்கள்',
      title: 'Wedding Ceremony',
      note: 'Traditional banana-leaf Muhurtham Virundhu (wedding feast) follows the ceremony.',
    },
    wishes: {
      heading: 'Your Presence and Blessings Mean the World to Us',
      subheading:
        'Celebrate this beautiful beginning with us. Leave your wishes and blessings for the couple.',
      thankYouTitle: 'Nandri — Thank You for Your Blessings',
      thankYouBody: 'Your heartfelt message has been added to the family blessing book.',
    },
    venue: {
      heading: 'Join Us in Celebrating Our Special Day',
      subheading:
        'Both celebrations are rooted in the heart of Chennai, with warm parking and assistance for elders.',
    },
  },

  sceneMarkers: [
    { id: 'scene-01', label: 'Parental Welcome', shortLabel: 'Welcome', progress: 0.03 },
    { id: 'scene-02', label: 'Reception Hall', shortLabel: 'Hall', progress: 0.27 },
    { id: 'scene-03', label: 'Reception Details', shortLabel: 'Reception', progress: 0.45 },
    { id: 'scene-04', label: 'Vinayagar Prayer', shortLabel: 'Prayer', progress: 0.63 },
    { id: 'scene-05', label: 'Muhurtham Ceremony', shortLabel: 'Muhurtham', progress: 0.83 },
  ] satisfies SceneMarker[],

  initialWishes: [
    {
      id: 'wish-1',
      name: 'Rajeshwari & Venkatesh Mama',
      message:
        'May Goddess Meenakshi and Lord Sundareswarar shower endless happiness, good health, and prosperity upon Ananya and Karthikeyan.',
      timestamp: 'Family Elder · Madurai',
    },
    {
      id: 'wish-2',
      name: 'Priya & Arvind Krishnan',
      message:
        'So excited to celebrate this gorgeous Tamil wedding with both families! Wishing you a lifetime of laughter, warmth, and filter coffee mornings.',
      timestamp: 'Close Friends · Bengaluru',
    },
    {
      id: 'wish-3',
      name: 'Smt. Kavitha & Sri Ramanathan',
      message:
        'Deeply grateful for the invitation. May your sacred Muhurtham mark the beginning of a blissful and harmonious journey together.',
      timestamp: 'Family Friends · Coimbatore',
    },
  ] satisfies WishEntry[],
} as const
