import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/home/Home'
import LS from './components/Login/LS'
import Naav from './components/Naav/Naav'
import Homeo from './components/homeo/Homeo'
import Upload from './components/homeo/upload'
import You from './components/homeo/You'
import Edit from './components/homeo/Edit'
import { useSelector } from 'react-redux';

function App() {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  return (
    <>
      <Naav />


      <Routes>
        {isLoggedIn ? (<>
          <Route path='/home' element={<Homeo />} />
          <Route path='/upload' element={<Upload />} />
          <Route path='/you' element={<You />} />
          <Route path='/edit' element={<Edit />} /></>
        ) : (<>
          <Route path='/login' element={<LS />} />
          <Route path='/' element={<Home />} /></>
        )}


      </Routes>
    </>
  )
}

export default App
