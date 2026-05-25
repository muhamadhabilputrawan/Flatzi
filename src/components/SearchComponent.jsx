
import { TextInput } from "flowbite-react"
import { IoMdSearch } from "react-icons/io";


export default function SearchComponent({onKeyUpAction}) {
    return(
        <div className="w-4xl">
        <TextInput id="email4" type="email" icon={IoMdSearch} placeholder="Searching Name Produck" onKeyUp={onKeyUpAction}/>
        </div>

    )
    
}