import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// Font Awesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBars, faTimes, faSearch, faSignOutAlt, faBell, faChevronDown, faHome, faNewspaper, faProjectDiagram, faUsers, faComment, faChartLine, faCog, faMapMarkerAlt, faGlobe, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faFacebookF, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons'

library.add(faBars, faTimes, faSearch, faSignOutAlt, faBell, faChevronDown, faHome, faNewspaper, faProjectDiagram, faUsers, faComment, faChartLine, faCog, faMapMarkerAlt, faGlobe, faEnvelope, faFacebookF, faTwitter, faInstagram, faYoutube)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.use(router)
app.mount('#app')