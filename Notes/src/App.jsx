import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(title, details);

    const copyTask = [...task];
    copyTask.push({ title, details })

    setTask(copyTask);
    console.log(task);

    settitle('');
    setDetails('');
  }

  const deleteNote = (index) => {
    const copyTask = [...task];
    copyTask.splice(index, 1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>

        <input type="text" placeholder='Enter Notes Heading' id='hello' className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
          value={title}
          onChange={(e) => {
            settitle(e.target.value)
          }} />

        <textarea type='text'
          className='px-5 w-full font-medium h-32 py-2 flec items-start flex-row border-2 outline-none rounded'
          placeholder='Write Details'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        >
        </textarea>
        <button className='bg-white font-medium w-full outline-none text-black px-5 py-2 rounded active:scale-95 cursor-pointer'>Add Notes</button>
      </form>

      <div className='lg:w-1/2 lg:border-1/2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto">
          {task.map((item, index) => {
            return <div key={index} className='flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
                <div>
                  <h3 className='text-xl font-bold leading-tight'>{item.title}</h3>
                  <p className='mt-3 leading-tight text-gray-500 font-medium break-all'>{item.details}</p>
                </div>
                <button onClick={() => {
                  deleteNote(index)
                }}
                 className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
              </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
