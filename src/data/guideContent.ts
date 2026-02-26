export interface GuideSection {
  id: string
  heading: string
  content: string[]
  image?: string
}

export const guideContent: GuideSection[] = [
  {
    id: '1',
    heading: 'Welcome to Your Tourism Guide',
    content: [
      'This guide will help you discover some of the most iconic landmarks and attractions. Whether you\'re planning a visit or just curious, we\'ve got you covered with essential information and fun facts.',
    ],
    image: '/guide/placeholder.svg',
  },
  {
    id: '2',
    heading: 'Getting Around',
    content: [
      'The city is well-connected by public transport. The underground (Tube) is the fastest way to travel between districts. Buses offer a scenic alternative and run throughout the day and night.',
      'Consider getting a travel card for unlimited travel within zones. Walking is also a great option in the central areas—many attractions are within easy walking distance of each other.',
    ],
  },
  {
    id: '3',
    heading: 'Best Time to Visit',
    content: [
      'Spring (March to May) and autumn (September to November) offer mild weather and fewer crowds. Summer is peak season with longer days but more tourists.',
      'Winter can be magical with holiday markets and festive lights. Many museums and attractions are open year-round, so you can plan based on your preferences.',
    ],
    image: '/guide/placeholder.svg',
  },
  {
    id: '4',
    heading: 'Must-See Landmarks',
    content: [
      'From historic palaces to modern skyscrapers, the city blends old and new. The Map section of this app shows you 10 key locations with descriptions and fun facts.',
      'Don\'t miss the changing of the guard, free museum entries, and the vibrant street life. Each neighborhood has its own character and charm.',
    ],
  },
  {
    id: '5',
    heading: 'Local Tips',
    content: [
      'Book popular attractions in advance to skip the queues. Many offer timed entry slots.',
      'Try the local cuisine—there\'s something for every palate. Street food markets are a great way to sample variety.',
      'Carry a reusable water bottle; tap water is safe to drink. Stay hydrated while exploring!',
    ],
  },
]
