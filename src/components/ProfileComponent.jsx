import { Avatar } from "flowbite-react"
import { Link } from "react-router-dom"
import { Button } from "flowbite-react"
import { Card } from "flowbite-react"


export default function ProfileComponent({habil}){
    return(
                <>
            <div className="p-3">
                <Link to="/">
                    <Button className=" w-30 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 text-white hover:bg-gradient-to-br focus:ring-cyan-300 dark:focus:ring-cyan-800 ">
                        Back
                    </Button>
                </Link>
            </div>

            <Card className="max-w-xl p-8 grid grid-cols-1 mx-auto">
                <div className="flex flex-col items-center pb-10">
                    <Avatar 
                        // height="200"
                        // width="200"
                        img={habil.avatar} 
                        className="mb-5 rounded-full shadow-lg w-40 h-40"
                    />
 
                    <h5 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">
                        {habil.name}
                    </h5>

                    <span className="text-base text-gray-500 dark:text-gray-400">
                        {habil.role}
                    </span>

                    <span className="text-base text-gray-500 dark:text-gray-400">
                        {habil.email}
                    </span>



                   
                    
                </div>
            </Card>


        </>
    )
}