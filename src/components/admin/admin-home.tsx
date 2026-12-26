// import { House, LogOut, Vote } from "lucide-react";
import { Link } from "react-router-dom";
import { Sidebar } from "../sidebar";
import { useNavigate } from "react-router-dom";

export function AdminHome() {
    const navigate  = useNavigate()

    function handleClick ()  {
        navigate('/participants')
    }

    return (
        <div className="flex h-screen bg[#FEFCFB]">
           <Sidebar />

           <div className="flex-1 relative h-screen overflow-auto">
                <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="flex flex-col gap-10 w-85 text-center">
                        <img
                            src="/eye.png"
                            className="w-50 h-50 mx-auto"
                            alt="olho ilustrativo" 
                        />

                        <strong className="text-[#727579] text-xl">
                            Nenhuma votação cadastrada
                        </strong>

                        <button 
                            onClick={handleClick } 
                            className="bg-[#D818A5] text-[#FAFAFA] font-medium w-full h-16 px-12 py-5 rounded-lg cursor-pointer"
                        >    
                            <Link to="/participants">Criar nova votação</Link> 
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}