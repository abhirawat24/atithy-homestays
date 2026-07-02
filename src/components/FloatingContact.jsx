import {MessageCircle} from "lucide-react";
import {sendWhatsApp} from "../utils/whatsapp";



function FloatingContact(){


return(

<button

onClick={()=>sendWhatsApp(
"Hello, I want to enquire about Atithy Homestay"
)}

className="
fixed
bottom-6
right-5
z-50
bg-green-600
text-white
w-16
h-16
rounded-full
shadow-2xl
flex
items-center
justify-center
hover:scale-110
transition
"

>


<MessageCircle size={32}/>


</button>

)

}


export default FloatingContact;