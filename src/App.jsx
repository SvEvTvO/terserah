import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import ProtectedRouteAfterogin from './assets/router/ProtectedRouteAfterLogin'
import Login from './assets/pages/Auth/Login'
import ProtectedRouteBeforeLogin from './assets/router/ProtectedRouteBeforeLogin'
import Dashboard from './assets/pages/Home/Dashboard'
import ConsultationIndex from './assets/pages/VaccinationSpot/Index'
import ConsultationDetail from './assets/Spot/RequestSpot'
import Consultation from './assets/pages/Consultation/Consultation'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            // <ProtectedRouteAfterogin>
            //   <Login />
            // </ProtectedRouteAfterogin>
            <Login />
          }
        />

        <Route
          path="/dashboard"
          element={
            // <ProtectedRouteBeforeLogin>
            //   <Dashboard />
            // </ProtectedRouteBeforeLogin>
              <Dashboard />
          }
        />

        <Route
          path="/Consultation"
          element={
            // <ProtectedRouteBeforeLogin>
            // <Consultation />
            // </ProtectedRouteBeforeLogin>
            <Consultation />
          }
        />

        <Route
          path="/Consultation1"
          element={
            // <ProtectedRouteBeforeLogin>
            // <ConsultationDetail />
            // </ProtectedRouteBeforeLogin>
            <ConsultationDetail />
            
          }
        />


      </Routes>
    </>
  )
}

export default App
