import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Git() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //  fetch('https://api.github.com/users/hiteshchoudhary')
    //  .then(response => response.json())
    //  .then(data => {
    //     console.log(data);
    //     setData(data)
    //  })
    // }, [])
    
  return (
  <div className="text-center m-4 bg-gray-600 text-white p-4 
                  text-lg sm:text-xl md:text-2xl lg:text-3xl rounded-lg shadow-lg">
    <p className="mb-4">Github followers: {data.followers}</p>
    <img 
      src={data.avatar_url} 
      alt="Git picture" 
      className="mx-auto w-32 sm:w-48 md:w-60 lg:w-72 rounded-full border-4 border-white shadow-md" 
    />
  </div>
)
}

export default Git

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/esha21khalid')
    return response.json()
}

