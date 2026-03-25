import React from 'react'

const page = async(props) => {
    const {id}=await props.params;
  return (
    <div>
        <h2>from blog [id]</h2>
        <h3>{id}</h3>
    </div>
  )
}

export default page