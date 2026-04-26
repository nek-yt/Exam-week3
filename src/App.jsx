import React from 'react'
import './App.css'
import axios from 'axios'
import Header from './components/header/Header'
import Body from './components/body/Body'
import Case from './components/case/Case'
import Buisnes from './components/buisnes/Buisnes'
import Fuiter from './components/fuiter/Fuiter'
import Faq from './components/faq/Faq'
import Footer from './components/footer/Footer'
import CRUD from './components/CRUD/Crud'

export default function App() {
  return (
    <>
      <Header />
      <Body />
      <Case />
      <Buisnes />
      <Fuiter />
      <Faq />
      <CRUD />
      <Footer />
    </>
  )
}
