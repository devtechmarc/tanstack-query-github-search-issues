import { FiRefreshCcw } from "react-icons/fi"

export const LoadingSpinner = () => {
  return (
    <div className="loading">
      <div className="animate-spin w-fit m-auto mt-10">
        <FiRefreshCcw size={40}/>
      </div>
    </div>    
  )
}
