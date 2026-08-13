const KEY = 'nss_site_content';

export const defaultContent = {
  hero: {
    badge: 'Educational Gaming Studio',
    line1: 'Nourishing Skills.',
    line2: 'Growing Confident',
    line3: 'Learners.',
    subtitle: 'Interactive learning experiences designed to build communication, creativity, confidence, and future-ready skills through play, exploration, and meaningful engagement.',
    checks: [
      'Screen-free & interactive learning',
      'Designed for all learning styles',
      'Trusted by schools & families',
    ],
    cta1: 'Explore Products',
    cta2: 'Contact Us',
  },

  stats: [
    { value: 5000, suffix: '+', label: 'Happy Learners' },
    { value: 200,  suffix: '+', label: 'Schools & Educators' },
    { value: 6,    suffix: '',  label: 'Learning Games' },
    { value: 98,   suffix: '%', label: 'Satisfaction Rate' },
  ],

  about: {
    heading1: 'Every Learner Has the',
    heading2: 'Potential to Grow',
    para1: 'At Nourishing Skills Studio, we believe that just as nourishing food helps the body thrive, meaningful learning experiences nourish the skills that shape confident communicators, creative thinkers, problem-solvers, and lifelong learners.',
    para2: 'Our mission: To design innovative games, training aids, and learning resources that make skill development interactive, meaningful, and enjoyable for learners, educators, families, and organisations.',
  },

  games: [
    {
      id: 'spot-on',
      tag: 'Language & Vocabulary',
      tagline: 'Spot It. Say It. Remember It.',
      title: 'Spot On!',
      subtitle: 'Language learning is most effective when children are actively involved.',
      description: 'Spot On! transforms vocabulary practice into an engaging experience where players observe, think, speak, and learn together. Whether identifying pictures, matching words, completing phrases, or describing what they see, every activity encourages children to build stronger language foundations while having fun. The game naturally develops curiosity, confidence, and communication — skills that extend far beyond the classroom.',
      differentiators: [
        'Observing carefully',
        'Recognising and recalling vocabulary',
        'Making word associations',
        'Describing pictures and ideas',
        'Building simple sentences',
        'Expressing thoughts with confidence',
      ],
      framework: 'CEFR Pre-A1 to A1 | Age 5+',
      skills: ['Vocabulary Development', 'Observation & Visual Perception', 'Word Recognition & Recall', 'Word Association', 'Sentence Formation', 'Speaking Confidence', 'Listening Skills', 'Memory & Concentration', 'Critical Thinking', 'Imagination & Creativity'],
      perfect: 'Children beginning language-learning, ESL learners, families & schools.',
      cta: 'Observe. Discover. Speak. Grow.',
      bg: '#273C90',
      accent: '#58C7D8',
      emoji: '🎯',
      images: [
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=500&q=80',
      ],
    },
    {
      id: 'chat-a-champ',
      tag: 'Speaking & Communication',
      tagline: 'One Deck. Multiple Games. Endless Conversations.',
      title: 'Chat-A-Champ',
      subtitle: 'Many learners know English. Few feel confident speaking it.',
      description: 'Chat-A-Champ bridges that gap by transforming speaking practice into exciting, interactive gameplay where every conversation builds confidence. Players ask questions, express opinions, tell stories, role-play, and connect meaningfully with others in authentic contexts.',
      framework: 'Recognising Words → Building Sentences → Confident Speaking',
      skills: ['Speaking Confidence', 'Listening', 'Storytelling', 'Vocabulary', 'Social Communication', 'Self Expression', 'Critical Thinking', 'Collaboration'],
      perfect: 'Parents, educators, ESL teachers, therapists & learners of all ages.',
      bg: '#F26B2B',
      accent: '#FFD54F',
      emoji: '💬',
      images: [
        'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1571260899304-425eee4c7efd?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80',
        'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=500&q=80',
      ],
    },
  ],

  testimonials: [
    {
      id: 't1',
      quote: "Spot On! completely transformed how my students engage with vocabulary. They actually ask to play it — every single day. The confidence I see in them now is remarkable.",
      name: "Ms. Priya Sharma",
      role: "Primary School Teacher, Mumbai",
      avatar: "PS",
      color: '#273C90',
    },
    {
      id: 't2',
      quote: "As a speech therapist, finding resources that genuinely encourage communication without pressure is rare. Chat-A-Champ is exactly that. My clients love it and their families are amazed.",
      name: "Dr. Ananya Rao",
      role: "Speech & Language Therapist",
      avatar: "AR",
      color: '#F26B2B',
    },
    {
      id: 't3',
      quote: "We introduced NSS games into our ESL programme and the change in speaking confidence has been incredible. Students who never raised their hand are now leading conversations.",
      name: "Mr. James Callahan",
      role: "EFL Educator, International School",
      avatar: "JC",
      color: '#58C7D8',
    },
    {
      id: 't4',
      quote: "My daughter plays Chat-A-Champ with her cousins every family gathering. It's the best screen-free activity we've found. She's become such a confident little communicator.",
      name: "Sunita Menon",
      role: "Parent, Bengaluru",
      avatar: "SM",
      color: '#273C90',
    },
  ],

  faqs: [
    {
      id: 'f1',
      q: 'What age is Spot On! suitable for?',
      a: 'Spot On! is suitable for all age groups starting from age 5 and above, but many activities can be adapted for younger learners with adult guidance.',
    },
    {
      id: 'f2',
      q: 'Is Spot On! only for English learners?',
      a: 'No. While designed to support English language development, the game also builds observation, memory, communication, and thinking skills — making it valuable for all learners of all age groups.',
    },
    {
      id: 'f3',
      q: 'Can teachers use Spot On! in classrooms?',
      a: 'Absolutely. Spot On! works well for whole-class teaching, small groups, learning stations, vocabulary practice, and revision activities. It adapts beautifully for groups of 2–30+ students.',
    },
    {
      id: 'f4',
      q: 'Does Spot On! support homeschooling?',
      a: 'Yes. Its flexible game modes make it ideal for parents looking to create enjoyable, screen-free learning experiences at home. Every round offers a new opportunity to discover language through play.',
    },
    {
      id: 'f5',
      q: 'Can it be used for speech and language development?',
      a: 'Yes. The visual prompts and adaptable gameplay provide rich opportunities for vocabulary building, expressive language practice, and natural conversational interaction.',
    },
    {
      id: 'f6',
      q: 'How can schools or organisations purchase in bulk?',
      a: 'We offer school, institutional, and bulk pricing. Please contact us at nskillsstudio@gmail.com or call +91 9821499770 and our team will put together a custom package for your needs.',
    },
  ],

  contact: {
    phone: '+91 9821499770',
    email: 'nskillsstudio@gmail.com',
    website: 'www.nourishingskills.com',
    ctaHeading1: 'Ready to Inspire',
    ctaHeading2: 'Confident Learners?',
    ctaSubtitle: 'Explore our games. Discover new learning experiences.\nInspire confident learners.',
  },
};

export function getContent() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const stored = JSON.parse(raw);
      return deepMerge(defaultContent, stored);
    }
  } catch (_) {}
  return defaultContent;
}

export function saveContent(content) {
  localStorage.setItem(KEY, JSON.stringify(content));
}

export function resetContent() {
  localStorage.removeItem(KEY);
}

function deepMerge(base, override) {
  const result = { ...base };
  for (const key of Object.keys(override)) {
    if (Array.isArray(override[key])) {
      result[key] = override[key];
    } else if (typeof override[key] === 'object' && override[key] !== null) {
      result[key] = deepMerge(base[key] || {}, override[key]);
    } else {
      result[key] = override[key];
    }
  }
  return result;
}
