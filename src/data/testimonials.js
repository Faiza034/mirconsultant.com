// Entries with `sample: true` are examples and show a small "Sample" label on the card.
// Real reviews: add them WITHOUT `sample: true`, then delete the samples.
// (The old development-only filter is removed, so everything below shows on the live site too.)
const ALL = [
  // ---- Real reviews go here ----

  // ---- Samples ----
  {
    sample: true,
    name: 'Ayesha Malik',
    destination: 'Germany',
    program: 'BS Computer Science',
    year: 2026,
    rating: 5,
    text: 'The team explained the admission requirements clearly and helped me organize my documents step by step. I always knew what to do next.',
  },
  {
    sample: true,
    name: 'Hamza Raza',
    destination: 'United Kingdom',
    program: 'MSc Business Management',
    year: 2026,
    rating: 5,
    text: 'I was confused about intakes and which universities suited my profile. The consultation gave me a clear shortlist and a proper timeline.',
  },
  {
    sample: true,
    name: 'Sana Iqbal',
    destination: 'Cyprus',
    program: 'BBA',
    year: 2026,
    rating: 4,
    text: 'Very supportive with the application forms and checklist. Replies were quick on WhatsApp whenever I had a question.',
  },
]

export const TESTIMONIALS = ALL