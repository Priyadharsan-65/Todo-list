import React from 'react'

const Form = ({handleFormDataChange,handleSubmit,formdata,editIndex}) => {
 
  return (

    <div>
        <h1 className='text-xl font-semibold'>Form-Table</h1>
        <div>
            <form  onSubmit={handleSubmit} >
                  <input  className='w-full border rounded-lg p-2 mb-4 hover:outline-none outline-none'
  type="text"  placeholder='Name'
  value={formdata.name}

  onChange={(event)=>{
    const {value}=event.target;
    handleFormDataChange('name',value)
  }}
 />

  <input  className='w-full border p-2 rounded-xl mb-4 hover:outline-none outline-none' type="email"placeholder='Email'
   required
    onChange={(event)=>{
    const {value}=event.target;
    handleFormDataChange('email',value)
  }}
  value={formdata.email}
  
  />
  <button className='bg-blue-500 px-3 py-2 rounded'>{editIndex === null? "Add":"Updata"}</button>
            </form>
        </div>
    </div>
  )
}

export default Form