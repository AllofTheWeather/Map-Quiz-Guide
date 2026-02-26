export interface Location {
  id: string
  lat: number
  lng: number
  title: string
  image: string
  description: string
  funFact: string
}

export const locations: Location[] = [
  {
    id: '1',
    lat: 51.5074,
    lng: -0.1278,
    title: 'Big Ben',
    image: '/locations/placeholder.svg',
    description: 'The iconic clock tower at the north end of the Palace of Westminster. One of the most recognizable landmarks in the world.',
    funFact: 'Big Ben is actually the name of the bell inside the tower, not the tower itself. The tower was renamed Elizabeth Tower in 2012.',
  },
  {
    id: '2',
    lat: 51.5014,
    lng: -0.1419,
    title: 'Buckingham Palace',
    image: '/locations/placeholder.svg',
    description: 'The official residence of the British monarch. A stunning example of neoclassical architecture.',
    funFact: 'The palace has 775 rooms, including 19 state rooms, 52 royal and guest bedrooms, and 78 bathrooms.',
  },
  {
    id: '3',
    lat: 51.5099,
    lng: -0.1182,
    title: 'Tower of London',
    image: '/locations/placeholder.svg',
    description: 'A historic castle on the north bank of the River Thames. Home to the Crown Jewels and centuries of history.',
    funFact: 'Ravens have been kept at the Tower since the 17th century. Legend says if they leave, the kingdom will fall.',
  },
  {
    id: '4',
    lat: 51.5007,
    lng: -0.1246,
    title: 'London Eye',
    image: '/locations/placeholder.svg',
    description: 'Europe\'s tallest cantilevered observation wheel, offering panoramic views of the city.',
    funFact: 'Each rotation takes about 30 minutes. On a clear day, you can see up to 40 km (25 miles) in all directions.',
  },
  {
    id: '5',
    lat: 51.5136,
    lng: -0.0986,
    title: 'Tower Bridge',
    image: '/locations/placeholder.svg',
    description: 'A combined bascule and suspension bridge over the River Thames. An iconic symbol of London.',
    funFact: 'The bridge opens about 1,000 times a year for river traffic. You can watch the schedule online.',
  },
  {
    id: '6',
    lat: 51.5076,
    lng: -0.0994,
    title: 'St Paul\'s Cathedral',
    image: '/locations/placeholder.svg',
    description: 'An Anglican cathedral and one of the most famous domed buildings in the world.',
    funFact: 'The current cathedral was designed by Christopher Wren and completed in 1710. It survived the Blitz in WWII.',
  },
  {
    id: '7',
    lat: 51.5155,
    lng: -0.0922,
    title: 'British Museum',
    image: '/locations/placeholder.svg',
    description: 'A museum dedicated to human history, art, and culture. One of the largest museums in the world.',
    funFact: 'The museum was founded in 1753 and was the first national public museum in the world.',
  },
  {
    id: '8',
    lat: 51.5024,
    lng: -0.1175,
    title: 'Westminster Abbey',
    image: '/locations/placeholder.svg',
    description: 'A Gothic abbey church and the traditional place of coronation and burial for English monarchs.',
    funFact: 'Every monarch since 1066 has been crowned here, except for Edward V and Edward VIII.',
  },
  {
    id: '9',
    lat: 51.5112,
    lng: -0.1199,
    title: 'Trafalgar Square',
    image: '/locations/placeholder.svg',
    description: 'A public square in the City of Westminster, featuring Nelson\'s Column and the National Gallery.',
    funFact: 'The square is named after the Battle of Trafalgar, a British naval victory in 1805.',
  },
  {
    id: '10',
    lat: 51.5045,
    lng: -0.0865,
    title: 'The Shard',
    image: '/locations/placeholder.svg',
    description: 'A 72-storey skyscraper and the tallest building in the United Kingdom.',
    funFact: 'The Shard has 11,000 glass panels covering its exterior—that\'s enough to cover eight football pitches.',
  },
]
