import React,{useEffect , useState } from 'react'


function MyComponent(){ 

    const [ width , setWidth]= useState(window.innerWidth)
    const [length, setLength] = useState(window.innerHeight)
    useEffect(()=>{
        window.addEventListener("resize",handleResize)
        console.log("EVENT LISTENER ADDED")

        return ()=>{
            window.removeEventListener("resize",handleResize)
            console.log("EVENT LISTENER REMOVED")
        }
        
    }, [])

    useEffect(()=>{
        document.title = `Size ${width} x ${length}`
    },[width,length])

    const handleResize=()=>{
        setLength(window.innerHeight)
        setWidth(window.innerWidth)
    }

  return (
    <main>
<p>  Window width: {width} px</p>
<p>  window height : {length} px</p>

    </main>
  )
    
}


export default MyComponent