
import { Link, Outlet } from 'react-router-dom'
import './App.css'

function App() {
  

  return (
    <div>
        <header className='p-2 text-center fs-2 fw-bold bg-light'>
           <Link to="/" className='text-decoration-none'><div className='bi bi-pencil-square'> Task Manager</div></Link>
           <div className='fs-6'>Schedule/Manage your appointments</div>
        </header>
        <section className='bg-image'>
          <div className='bg-shade p-4'>
              <Outlet />
          </div>
        </section>
    </div>
  )
}

export default App
