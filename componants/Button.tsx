import { FC, ReactNode } from 'react'

interface ButtonProps {
  variant: "primery" | "scondary" | "outline";
  isFullSize?:boolean
  children: ReactNode 
}

const Button: FC<ButtonProps> = ({variant="primery", isFullSize, children}) => {
  return <button className={`btn ${variant==="primery"?"btn-primery":variant==="scondary"?"btn-scondary":"btn-outline"}`}>
    {children}
  </button>
}

export default Button