import React from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const Create = () => {
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    axios.post('http://localhost:3000/create-post', formData)
    .then((response) => {
      navigate("/feed")
    })
    .catch((error) => { 
      console.error('Error creating post:', error)
    })
  }
  return (
   <section className='create-post-section'>
    <h1>CREATE POST</h1>
    <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input type="file" name="image" accept="image/*" />
        <input type="text" name="caption" placeholder='enter the caption'/>
        <button type="submit">SUBMIT</button>
    </form>
   </section>
  )
}

export default Create