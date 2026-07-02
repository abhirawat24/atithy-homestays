import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";

import { sendWhatsApp } from "../utils/whatsapp";


import room1 from "../assets/rooms/room1.jpeg";
import room2 from "../assets/rooms/room2.jpeg";
import room3 from "../assets/rooms/room3.jpeg";




const slides=[


{
image:room1,

title:"Double Bed Room",

text:
"Comfortable rooms with peaceful surroundings and beautiful Kumaon vibes."

},




{
image:room2,

title:"Modern Amenities",

text:
"Geyser • Heater • AC • WiFi • Hot Shower • Comfortable Stay"

},





{
image:room3,

title:"Stay Information",

text:
"Check-In: 12:00 PM | Check-Out: 11:00 AM | Family Friendly Stay"

}


];








function Rooms(){



const [index,setIndex]=useState(0);






useEffect(()=>{


const timer=setInterval(()=>{


setIndex(
prev=>(prev+1)%slides.length
);


},5000);



return()=>clearInterval(timer);


},[]);








const next=()=>{

setIndex(
(index+1)%slides.length
);

};





const prev=()=>{


setIndex(
(index-1+slides.length)%slides.length
);


};








return(





<section


id="rooms"


className="
py-20
md:py-28
px-5
md:px-6
bg-[#faf8f3]
"


>



<div


className="
max-w-7xl
mx-auto
"



>










{/* Heading */}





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
mb-12
"



>




<h2


className="
text-4xl
md:text-5xl
font-serif
text-gray-900
"



>


Our Rooms


</h2>






<p


className="
mt-4
text-gray-600
text-base
md:text-lg
"



>


A comfortable stay surrounded by the beauty of Uttarakhand


</p>






</motion.div>














{/* Slider */}





<div


className="
relative
max-w-5xl
mx-auto
h-[460px]
sm:h-[500px]
md:h-[600px]
rounded-3xl
overflow-hidden
shadow-2xl
"



>








<AnimatePresence mode="sync">



<motion.img



key={slides[index].image}



src={slides[index].image}



alt={slides[index].title}




initial={{

opacity:0,

scale:1.08

}}



animate={{


opacity:1,

scale:1


}}



exit={{


opacity:0,

scale:1.02


}}



transition={{


duration:.7

}}




className="
absolute
inset-0
w-full
h-full
object-cover
"



/>



</AnimatePresence>









{/* Dark overlay */}





<div


className="
absolute
inset-0
bg-gradient-to-t
from-black/85
via-black/30
to-transparent
"



></div>












{/* Content */}





<div



className="
absolute
bottom-0
p-6
md:p-12
text-white
w-full
"



>




<AnimatePresence mode="wait">





<motion.div



key={slides[index].title}



initial={{


opacity:0,

y:30


}}



animate={{


opacity:1,

y:0


}}



transition={{


duration:.5

}}



>








<h3



className="
text-3xl
md:text-5xl
font-serif
"



>


{slides[index].title}



</h3>










<p



className="
mt-4
text-base
md:text-xl
max-w-2xl
text-white/90
"



>


{slides[index].text}



</p>









<button



onClick={()=>sendWhatsApp(


"Hello, I want to enquire about room availability at Atithy Homestay"


)}




className="
mt-6
bg-green-700
hover:bg-green-800
px-7
py-3
rounded-full
flex
items-center
gap-2
transition
shadow-lg
"



>




<MessageCircle size={20}/>


Book Room



</button>






</motion.div>






</AnimatePresence>







</div>













{/* Left Arrow */}




<button



onClick={prev}



className="
absolute
left-3
md:left-6
top-1/2
-translate-y-1/2
bg-white/85
text-black
p-3
rounded-full
shadow-xl
hover:scale-110
transition
z-10
"



>


<ChevronLeft size={24}/>


</button>













{/* Right Arrow */}





<button



onClick={next}



className="
absolute
right-3
md:right-6
top-1/2
-translate-y-1/2
bg-white/85
text-black
p-3
rounded-full
shadow-xl
hover:scale-110
transition
z-10
"



>



<ChevronRight size={24}/>



</button>









</div>







</div>





</section>




)





}



export default Rooms;