import hero from './components/HERO.json'
import cards from './components/CARDS.json'
import entities from './components/entities/index'
import layout from './layout/index'
import pages from './pages/index'

const DATA = {
    hero,
    cards,
    ...entities,
    ...layout,
    ...pages,
}

export default DATA;