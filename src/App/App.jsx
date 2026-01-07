import { useState } from 'react'
import './App.css'
import Home from '../Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from '../Components/Main/Navbar'
import Start from '../Components/Main/Start'
import Footer from '../Components/Main/Footer'
import Movies from '../Pages/Movies'
import Support from '../Pages/Support'
import Subscription from '../Pages/Subscription'
import Search from '../Components/Main/Search'
import MoviePage from '../Components/Movie/MoviePage'
import ActorBio from '../Components/Movie/ActorBio'

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/sobscription' element={<Subscription />} />
        <Route path='/support' element={<Support />} />
        <Route path='/search' element={<Search />} />

        <Route path="/movie/:id" element={<MoviePage />} />
        <Route path="/actor/:id" element={<ActorBio />} />


      </Routes>

      <Start />
      <Footer />
    </BrowserRouter>
  )
}

export default App
