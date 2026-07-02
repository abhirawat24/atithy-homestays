import { motion } from "framer-motion";

import {
Wifi,
Bath,
Snowflake,
Flame,
ShowerHead,
Car,
Bike
} from "lucide-react";





const amenities = [


{
icon:<Wifi size={36}/>,
title:"Free WiFi",
text:"High speed internet facility available for a comfortable stay."
},



{
icon:<Bath size={36}/>,
title:"Geyser",
text:"Hot water facility available for guests throughout the day."
},



{
icon:<Flame size={36}/>,
title:"Heater Facility",
text:"Stay warm and comfortable during cold mountain weather."
},



{
icon:<Snowflake size={36}/>,
title:"AC Rooms",
text:"Well maintained rooms with cooling facilities."
},




{
icon:<Bath size={36}/>,
title:"Attached Washroom",
text:"Private attached washrooms with every room."
},





{
icon:<ShowerHead size={36}/>,
title:"Shower Facility",
text:"Clean and comfortable shower facilities available."
},





{
icon:<Car size={36}/>,
title:"Cab Service",
text:"Local travel assistance and cab services available."
},




{
icon:<Bike size={36}/>,
title:"Rental Scooty",
text:"Explore nearby places with rental scooty options."
}


];






function Amenities(){



return (


<section

id="amenities"

className="
py-20
px-5
md:py-28
md:px-6
bg-[#faf8f3]
"

>



<div

className="
max-w-7xl
mx-auto
px-6
"

>





<motion.div


initial={{
opacity:0,
y:30
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:.7
}}


className="
text-center
mb-16
"

>


<h2

className="
text-5xl
font-serif
text-gray-900
"

>


Amenities


</h2>



<p

className="
mt-5
text-gray-600
text-lg
"

>


Everything you need for a comfortable stay


</p>


</motion.div>









<div

className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-7
"


>




{

amenities.map((item,index)=>(



<motion.div



key={index}



initial={{
opacity:0,
y:40
}}



whileInView={{
opacity:1,
y:0
}}



viewport={{
once:true
}}



transition={{
duration:.5,
delay:index*0.1
}}



whileHover={{
y:-10
}}



className="
bg-white/70
backdrop-blur-lg
border
border-white
rounded-3xl
p-7
shadow-lg
hover:shadow-2xl
transition
"



>




<div

className="
text-green-700
mb-5
"

>

{item.icon}

</div>






<h3

className="
text-xl
font-serif
text-gray-900
"

>

{item.title}

</h3>






<p

className="
mt-3
text-gray-600
leading-relaxed
"

>


{item.text}


</p>





</motion.div>



))


}




</div>






</div>


</section>


)



}



export default Amenities;