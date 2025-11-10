import React from 'react'
import Card from './components/card.jsx'

const App = () => {
  return (
  <div>
   <Card name = "Jobayer Ahmed" mail = "jobayer.ahmed@gmail.com" number = "01234567890" location = "Savar, Dhaka, Bangladesh" />
   <Card name = "Alex Rose" mail = "alex.rose@gmail.com" number = "01234567890" location = "NYC, USA" />
   <Card name = "Mitchell Ford" mail = "Mitchell.Ford@gmail.com" number = "01234567890" location = "Melbourne, Australia" />
   <Card name = "Nushimoto Nakamura" mail = "nushimoto.nakamura@gmail.com" number = "01234567890" location = "Tokyo, Japan" />
    </div>
  )
}

export default App