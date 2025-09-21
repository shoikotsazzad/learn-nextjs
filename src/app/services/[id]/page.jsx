import React from 'react'

export default function ServiceDetailPage({params}) {
    const id = params.id;
  return (
    <div>
      <h1 className='text-bold text-3xl'>Service Detail Page</h1>
      <p>ID: {id}</p>
    </div>
  )
}
