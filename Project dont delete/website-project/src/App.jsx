import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      img: 'https://i.pinimg.com/736x/c2/4d/0d/c24d0d7542ee6be66bf4270123c15df4.jpg',
      intro: '',
      color: 'blue',
      tag: 'Satisfied'
    },
    {
      img: 'https://i.pinimg.com/736x/2f/c3/39/2fc33918471597febc22493c3d0ba947.jpg',
      intro: '',
      color: 'lightseagreen',
      tag: 'Underserved'
    },
    {
      img: 'https://i.pinimg.com/736x/93/6c/28/936c28e75d957e19ab62b8206eb633cb.jpg',
      intro: '',
      color: 'Red',
      tag: 'Underbanked'
    },
    {
      img: 'https://i.pinimg.com/736x/e3/ff/5b/e3ff5b987a8f4df3d640b35d8d1603bb.jpg',
      intro: '',
      color: 'royalblue',
      tag: 'Underranked'
    },
    {
      img: 'https://i.pinimg.com/1200x/cd/41/28/cd41280d03f7c185062f9ff67545c5aa.jpg',
      intro: '',
      color: 'black',
      tag: 'Platinum'
    }
  ]

  return (
    <div>
      <Section1 users={users} />  
      <Section2/>  
    </div>
  )
}

export default App
