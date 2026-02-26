export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctIndex: number
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: '1',
    question: 'What is Big Ben actually the name of?',
    options: ['The clock tower', 'The bell inside the tower', 'The building next to it', 'The street it\'s on'],
    correctIndex: 1,
  },
  {
    id: '2',
    question: 'How many rooms does Buckingham Palace have?',
    options: ['500', '650', '775', '900'],
    correctIndex: 2,
  },
  {
    id: '3',
    question: 'Why are ravens kept at the Tower of London?',
    options: ['For pest control', 'Tradition since the 17th century', 'They were a gift', 'For tourist shows'],
    correctIndex: 1,
  },
  {
    id: '4',
    question: 'How long does one full rotation of the London Eye take?',
    options: ['15 minutes', '20 minutes', '30 minutes', '45 minutes'],
    correctIndex: 2,
  },
  {
    id: '5',
    question: 'Approximately how many times does Tower Bridge open per year?',
    options: ['500', '750', '1000', '1500'],
    correctIndex: 2,
  },
  {
    id: '6',
    question: 'Who designed St Paul\'s Cathedral?',
    options: ['Inigo Jones', 'Christopher Wren', 'John Nash', 'Nicholas Hawksmoor'],
    correctIndex: 1,
  },
  {
    id: '7',
    question: 'When was the British Museum founded?',
    options: ['1653', '1703', '1753', '1803'],
    correctIndex: 2,
  },
  {
    id: '8',
    question: 'Since when have English monarchs been crowned at Westminster Abbey?',
    options: ['876', '1066', '1215', '1485'],
    correctIndex: 1,
  },
  {
    id: '9',
    question: 'What battle is Trafalgar Square named after?',
    options: ['Battle of Waterloo', 'Battle of Trafalgar', 'Battle of Hastings', 'Battle of Britain'],
    correctIndex: 1,
  },
  {
    id: '10',
    question: 'How many glass panels cover The Shard\'s exterior?',
    options: ['5,000', '8,000', '11,000', '15,000'],
    correctIndex: 2,
  },
]
