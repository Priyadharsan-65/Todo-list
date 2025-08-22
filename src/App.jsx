import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from "./component/Form"
import Table from "./component/Table"
import { use } from 'react'
function App() {


  const innitialform={
  name:"",
  email:""
 }
 const [editIndex,setEditIndex]=useState(null)

 const [formdata,setFormData]=useState(innitialform)


 const handleFormDataChange=(key,value)=>{


  setFormData({
    ...formdata,
    [key]:value
  })




 }

 const [tableData,setTableData]=useState([]);

 const handleSubmit=(event)=>{
  event.preventDefault()
 
    if(editIndex==null){
      setTableData([...tableData,formdata])
  setFormData(innitialform)

    }
    else{
      tableData[editIndex]=formdata
      setFormData(innitialform)
      setTableData(tableData)
      setEditIndex(null)
    }
  


 }



const handleEdit=(index)=>{
  const clickindex=tableData[index]
  setFormData(clickindex)

  setEditIndex(index)

}
  

 
  const [count, setCount] = useState(0)

  return (
    <div>

    <Form  handleFormDataChange={handleFormDataChange}  handleSubmit={handleSubmit}
    formdata={formdata} editIndex={editIndex}/>
    <Table tableData={tableData}  handleEdit={handleEdit}/>

    </div>
  )
}

export default App
