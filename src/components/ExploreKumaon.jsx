import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";

import { sendWhatsApp } from "../utils/whatsapp";

import nainital from "../assets/places/nainital.jfif";
import bhimtal from "../assets/places/bhimtal.jfif";
import sattal from "../assets/places/sattal.jfif";
import kaichi from "../assets/places/kaichi.jfif";
import naukuchiatal from "../assets/places/nakuchiatal.webp";


const places = [

{
name:"Nainital",
image:nainital,
desc:
"The famous lake city of Uttarakhand surrounded by beautiful Kumaon hills, boating spots and scenic views."
},

{
name:"Bhimtal",
image:bhimtal,
desc:
"A peaceful lakeside destination known for its calm atmosphere, beautiful lake and mountain views."
},

{
name:"Sattal",
image:sattal,
desc:
"A hidden gem of Kumaon featuring seven lakes surrounded by forests and natural beauty."
},

{
name:"Kainchi Dham",
image:kaichi,
desc:
"A spiritual destination famous for its peaceful surroundings and beautiful Himalayan atmosphere."
},

{
name:"Nakuchiatal",
image:naukuchiatal,
desc:
"A quiet nine-corner lake perfect for nature lovers and a relaxing escape."
}

];



function ExploreKumaon(){


const [index,setIndex] = useState(0);



useEffect(()=>{

const timer=setInterval(()=>{

setIndex(prev => (prev+1)%places.length)

},5000)


return ()=>clearInterval(timer);


},[])





const next=()=>{

setIndex(
(index+1)%places.length
)

}



const prev=()=>{

setIndex(
(index-1+places.length)%places.length
)

}




return (

<section

id="explore"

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
mb-10
sm:mb-14
"

>


<h2

className="
text-3xl
sm:text-4xl
md:text-5xl
font-serif
text-gray-900
"

>

Explore Kumaon

</h2>



<p

className="
mt-3
sm:mt-4
text-gray-600
text-sm
sm:text-base
md:text-lg
"

>

Discover beautiful places near Atithy Homestays

</p>


</motion.div>







<div


className="
max-w-5xl
mx-auto
relative
h-[480px]
sm:h-[520px]
md:h-[560px]
rounded-3xl
overflow-hidden
shadow-2xl
"

>





<AnimatePresence initial={false}>


<motion.img


key={places[index].image}


src={places[index].image}


alt={places[index].name}



initial={{
opacity:0,
scale:1.08
}}



animate={{
opacity:1,
scale:1
}}



exit={{
opacity:0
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






<div

className="
absolute
inset-0
bg-gradient-to-t
from-black/90
via-black/50
to-transparent
"

>

</div>







<div


className="
absolute
bottom-0
w-full
p-5
sm:p-8
md:p-12
pb-14
sm:pb-20
text-white
"

>


<AnimatePresence mode="wait">


<motion.div


key={places[index].name}



initial={{
opacity:0,
y:25
}}


animate={{
opacity:1,
y:0
}}


transition={{
duration:.5
}}


>





<div

className="
flex
items-center
gap-2
mb-3
text-white/90
text-sm
sm:text-base
"

>

<MapPin size={18}/>

Nearby Destination

</div>






<h3


className="
text-3xl
sm:text-4xl
md:text-5xl
font-serif
"

>

{places[index].name}

</h3>







<p


className="
mt-3
sm:mt-4
max-w-2xl
text-sm
sm:text-base
md:text-lg
text-white/90
leading-relaxed
"

>


{places[index].desc}


</p>









<button


onClick={()=>sendWhatsApp(

`Hello, I want information about visiting ${places[index].name} from Atithy Homestay`

)}



className="
mt-6
bg-green-700
hover:bg-green-800
px-7
py-4
min-w-[160px]
rounded-full
transition
shadow-lg
text-sm
sm:text-base
"

>


Plan Your Visit


</button>








<div


className="
flex
gap-2
mt-6
"

>


{

places.map((_,i)=>(


<button


key={i}


onClick={()=>setIndex(i)}


className={

`
w-2.5
h-2.5
sm:w-3
sm:h-3
rounded-full
transition

${index===i
?"bg-white"
:"bg-white/40"
}

`

}


/>


))

}



</div>





</motion.div>


</AnimatePresence>



</div>










<button


onClick={prev}



className="
absolute
left-2
sm:left-5
top-1/2
-translate-y-1/2
bg-white/20
backdrop-blur-md
hover:bg-white/40
text-white
p-2
sm:p-3
rounded-full
shadow-xl
transition
"

>


<ChevronLeft size={22}/>


</button>










<button


onClick={next}



className="
absolute
right-2
sm:right-5
top-1/2
-translate-y-1/2
bg-white/20
backdrop-blur-md
hover:bg-white/40
text-white
p-2
sm:p-3
rounded-full
shadow-xl
transition
"

>


<ChevronRight size={22}/>


</button>






</div>







</div>


</section>


)

}


export default ExploreKumaon;