import { createApp } from 'vue'
import App from './App.vue'

// Font Awesome core
import { library } from '@fortawesome/fontawesome-svg-core'

// Icon packs
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

// Vue component
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Tambahkan icon ke library
library.add(fas, far, fab)

createApp(App)
.component('font-awesome-icon', FontAwesomeIcon)
.mount('#app')