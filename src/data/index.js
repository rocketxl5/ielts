import components from './components/index.js'
import layout from './layout/index.js'
import pages from './pages/index.js'
import app from './COMMON.data.json'

export const appData = {
    ...components,
    ...layout,
    ...pages,
    common: app.common
}