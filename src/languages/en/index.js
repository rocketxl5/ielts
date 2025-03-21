import collections from './components/collections/index'
import entities from './components/entities/index'
import layout from './layout/index'
import pages from './pages/index'

const global = {
    ...collections,
    ...entities,
    ...layout,
    ...pages,
}

export default global;