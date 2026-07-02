import {motion} from "framer-motion";
import {
Car,
MapPin,
Train,
Phone
} from "lucide-react";

import {sendWhatsApp} from "../utils/whatsapp";



const support=[


{
icon:<Train/>,
title:"Railway Pickup",

desc:
"Need pickup or drop from Kathgodam Railway Station? Contact us.",

message:
"Hello, I need help with railway pickup from Atithy Homestay."
},



{
icon:<Car/>,
title:"Vehicle Support",

desc:
"Need a cab or rental vehicle during your stay? Ask the owner.",

message:
"Hello, I need information about vehicle availability during my stay."
},



{
icon:<MapPin/>,
title:"Local Guidance",

desc:
"Get suggestions for nearby places and travel routes.",

message:
"Hello, I need guidance about nearby places from Atithy Homestay."
}



]




function TravelServices(){


return(


<section

className="
py-24 px-6
bg-white
"


>


<div className="
max-w-6xl mx-auto
"



>


<div className="
text-center mb-14
">


<p className="
text-green-700 font-semibold
">

Guest Support

</p>


<h2 className="
text-5xl font-bold mt-3
">

Need Any Help?

</h2>


<p className="
mt-5 text-gray-600
">

Our team is here to help you with
your stay and travel requirements.

</p>


</div>




<div className="
grid md:grid-cols-3 gap-8
">


{


support.map((item,index)=>(


<motion.div


key={item.title}


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
delay:index*.2
}}



whileHover={{
scale:1.04
}}


className="
rounded-3xl
p-8
bg-[#faf8f3]
shadow-lg
"


>



<div className="
text-green-700 mb-5
">

{item.icon}

</div>



<h3 className="
text-2xl font-bold
">

{item.title}

</h3>



<p className="
mt-3 text-gray-600
">

{item.desc}

</p>




<button


onClick={()=>sendWhatsApp(item.message)}


className="
mt-6
bg-green-700
text-white
px-6 py-3
rounded-full
"

>


Contact Owner


</button>



</motion.div>



))


}



</div>






<div className="
mt-14
flex justify-center
"

>


<a

href="tel:+919639955590"

className="
flex items-center gap-3
border-2
border-green-700
px-8 py-4
rounded-full
"

>

<Phone size={20}/>

Call Atithy Homestay

</a>


</div>





</div>


</section>


)

}



export default TravelServices;