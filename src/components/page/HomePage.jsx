import React from 'react'
import Header from '../layout/Header'
import InputSection from '../sections/InputSection'
import FilterSection from '../sections/FilterSection'
import ToDoSection from '../sections/ToDoSection'
import ActionSection from '../sections/ActionSection'
import Footer from '../layout/Footer'

const HomePage = () => {
  return (
    <>
    <Header />
    <InputSection />
    <FilterSection />
    <ToDoSection />
    <ActionSection />
    <Footer />
    </>
  )
}

export default HomePage