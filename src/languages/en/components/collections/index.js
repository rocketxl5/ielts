import  courses from './COURSES.json'
import  mocktests from './MOCKTESTS.json'
import  teachers from './TEACHERS.json'
import  testimonials from './TESTIMONIALS.json'
import slides from './SLIDES.json'

const COLLECTIONS = { cards: [courses, mocktests, teachers, testimonials, slides].map(set => set), slides: slides }

export default COLLECTIONS;