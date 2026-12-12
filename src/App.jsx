
import React from 'react'
import { useState } from 'react'
import { X } from 'lucide-react'
const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const SubmitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({ title, details })
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }


  const deleteNote=(idx)=>{
       const copyTask = [...task]
       copyTask.splice(idx, 1)
       setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={SubmitHandler} className='flex items-start flex-col lg:w-1/2 gap-4 p-10'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input
          type="text"
          placeholder='Enter your notes heading'
          className='border-2 rounded w-full px-2 py-5 font-medium'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <textarea
          type="text"
          placeholder='Enter your notes details'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
          className='h-40 border-2 rounded w-full px-2 py-2 font-medium'
        />

        <button className='bg-white text-black active:scale-95 border-2 rounded w-full py-3 font-medium'>
          Add Note
        </button>

      </form>

      <div className='lg:w-1/2 bg-black lg:border-l-2 p-10'>

        <h1 className='text-2xl font-bold'>My Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-4 mt-5 overflow-auto h-full'>

          {task.map(function(elem, idx) {
            return (
              <div key={idx} className=' relative h-52 w-40 rounded-2xl text-black p-4 bg-[url("https://png.pngtree.com/png-vector/20230102/ourmid/pngtree-sticky-pastel-notes-aesthetic-smooth-color-paper-png-image_6548936.png")] bg-cover bg-center bg-no-repeat'>
                      
                <button onClick={()=>{
                 deleteNote(idx)
                }}> <h2 className=" cursor-pointer active:scale-95 absolute top-5 right-5 bg-red-500 p-1 rounded-full text-xs     "><X size={16} color="#ffffff" strokeWidth={2.75} /> </h2>    </button>

                <h3 className='leading-tight text-xl font-bold py-5'>{elem.title}</h3>

                <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>

              </div>
            )
          })}

        </div>

      </div>

    </div>
  )
}

export default App
