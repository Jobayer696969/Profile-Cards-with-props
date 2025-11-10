import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
      <img className='myImage' src="https://storage.googleapis.com/pod_public/1300/271333.jpg" alt="Gojo" />
      <h1>{props.name}</h1>
      <h3>Professional Full Stack Developer</h3>
      <p>Your vision & my dedication's FUSION is gonna blow out the world.</p>
      <p>Let's make it happend.</p>
        <div className='contactButton'>
          <button className='button'>Contact ME</button>
        </div>
        <div>
        <div className='mail' >
          <img className='mailLogo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyeNUuICJefahbMC_V_NK6RR6O4oC8qREmdQ&s" alt="" />
          <p>{props.mail}</p>
        </div>
        <div className='phone' >
          <img className='phoneLogo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrJtKGjGuQrzJtdNZWKuUlukKbYPLlJ6Tnjw&s" alt="" />
          <p>{props.number}</p>
        </div>
        <div className='address' >
          <img className='addressLogo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoFP0BILtk3UUPsaMja21gD29X0uVASog0MA&s" alt="" />
          <p>{props.location}</p>
        </div>
        <div>
          
        </div>
      </div>
    </div>
  )
}
export default Card