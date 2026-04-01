import React from "react"
import {FC} from "react"


interface HeadingProps{
    title: string,
    isCenterd?:boolean
}



 const Heading: FC<HeadingProps> = ({title, isCenterd}) => {
  return (
    <h1 className={`${isCenterd &&'text-center'} bg-clip-text text-transparent bg-linear-to-tr from-sky-200 via-sky-500 to-sky-200 font-extrabold text-2xl sm:text-3xl lg:text-4xl  h-15 pt-4`} >
      {title}
      </h1>
  )
}

export default Heading
