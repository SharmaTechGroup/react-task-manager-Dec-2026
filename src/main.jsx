import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie'
import router from './routes/routes.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import store from './store/store.jsx'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <CookiesProvider>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
  </CookiesProvider>
)
