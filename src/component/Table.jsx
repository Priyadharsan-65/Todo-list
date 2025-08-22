import React from 'react'

const Table = ({tableData,handleEdit}) => {
  return (
   <table className='w-full mt-7 border'>
   <thead>
    <tr className='bg-gray-100'>
       <td className='border p-2'>Name</td>
       <td className='border'>Email</td>
       <td className='border'>Action</td>
    </tr>
   </thead>
      <tbody>
    {tableData.map((data,index)=>{
        return(
           <tr key={index}>
            <td className='border border-gray-300 px-4 py-2'>
{data.name}
            </td>
            <td className='border border-gray-300 px-4 py-2'>
{data.email}
            </td>
            <td className='space-x-4 border border-gray-300'>
            <button className= 'bg-blue-600 text-white px-3 py-2 rounded' onClick={()=>{
                handleEdit(index)
            }}>
                Edit</button>
<button className='bg-red-700 text-white px-3 py-2 rounded'>Delete</button>
</td>
           </tr>
        )
    })}
   </tbody>


   </table>
  )
}

export default Table