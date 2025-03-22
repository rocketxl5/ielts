import collections from './components/collections/index'
import entities from './components/entities/index'
import layout from './layout/index'
import pages from './pages/index'

const global = {
    common: {
        appTitle: 'IELTS7 online',
        appDescription: 'IELTS7 online',
        appKeywords: 'IELTS7 online',
        appAuthor: 'IELTS7 online',
        appCopyRight: `Copyright \u00A9${new Date().getFullYear()} IELTS7 Taipei All rights reserved`,
    },
    ...collections,
    ...entities,
    ...layout,
    ...pages,
}

export default global;