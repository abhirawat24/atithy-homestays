import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";

import { sendWhatsApp } from "../utils/whatsapp";

import heroVideo from "../assets/hero/hero.mp4";
import logo from "../assets/logo.png";



function Hero(){


return (



<section
id="home"
className="
relative
min-h-screen
py-20
px-5
md:py-28
md:px-6
"
>





{/* Background Video */}



<video


src={heroVideo}

autoPlay
loop
muted
playsInline
preload="metadata"


className="
absolute
inset-0
w-full
h-full
object-cover
object-center
brightness-[0.75]
"


/>










{/* Overlay */}



<div


className="
absolute
inset-0
bg-black/50
"


></div>













{/* Content */}




<div


className="
relative
z-10
w-full
"


>


<div


className="
max-w-7xl
mx-auto
px-5
md:px-6
text-white
"


>



<motion.div



initial={{

opacity:0,

y:40

}}



animate={{

opacity:1,

y:0

}}



transition={{

duration:1

}}



className="
text-center
md:text-left
"


>










{/* Location */}





<div


className="
flex
items-center
gap-2
mb-5
justify-center
md:justify-start
text-white/90
text-sm
md:text-base
"


>


<MapPin size={20}/>


<p>

Kathgodam, Uttarakhand

</p>



</div>












{/* Logo */}





<motion.img


src={logo}


alt="Atithy Home Stays Logo"



animate={{

y:[0,-8,0]

}}



transition={{

duration:5,

repeat:Infinity

}}




className="
w-28
sm:w-36
md:w-52
mx-auto
md:mx-0
drop-shadow-[0_0_35px_rgba(255,255,255,0.9)]
bg-white/25
backdrop-blur-md
rounded-3xl
p-3
md:p-4
"


/>













{/* Heading */}





<h1


className="
mt-5
text-4xl
sm:text-5xl
md:text-7xl
font-serif
font-semibold
leading-tight
max-w-3xl
"


>


Atithy


<span className="font-light">


Home Stays


</span>



</h1>













{/* Tagline */}




<p


className="
mt-4
text-xl
md:text-2xl
italic
font-serif
text-white/90
"


>


Atithy Devo Bhava


</p>













<p


className="
mt-5
text-base
md:text-xl
text-white/80
max-w-2xl
mx-auto
md:mx-0
"


>


Where every stay feels like home.

Experience warm hospitality surrounded by

the beauty of Kumaon hills.


</p>
















{/* Buttons */}


<div


className="
mt-8
flex
flex-col
sm:flex-row
gap-4
justify-center
md:justify-start
"


>





<button



onClick={()=>sendWhatsApp(

"Hello, I want to enquire about room availability at Atithy Homestay"

)}




className="
bg-green-700
hover:bg-green-800
px-7
py-4
min-w-[160px]
rounded-full
flex
items-center
justify-center
gap-2
transition
shadow-lg
text-sm
sm:text-base
"



>


<MessageCircle size={20}/>


Book Your Stay


</button>









<a


href="tel:+919639955590"



className="
bg-white
text-black
px-7
py-4
min-w-[160px]
rounded-full
flex
items-center
justify-center
gap-2
shadow-lg
text-sm
sm:text-base
"


>


<Phone size={20}/>


Call Now


</a>






</div>













{/* Info Cards */}





<div


className="
mt-10
grid
grid-cols-2
md:grid-cols-3
gap-4
max-w-xl
mx-auto
md:mx-0
"


>






<div


className="
bg-white/20
backdrop-blur-md
rounded-2xl
p-4
"


>


<p className="font-bold text-xl md:text-2xl">

3

</p>


<p className="text-sm md:text-base">

Rooms

</p>



</div>











<div


className="
bg-white/20
backdrop-blur-md
rounded-2xl
p-4
"


>


<p className="font-bold text-xl md:text-2xl">

24/7

</p>


<p className="text-sm md:text-base">

Support

</p>



</div>











<div


className="
hidden
md:block
bg-white/20
backdrop-blur-md
rounded-2xl
p-4
"


>


<p className="font-bold text-2xl">

Kumaon

</p>


<p>

Explore Hills

</p>


</div>







</div>







</motion.div>







</div>




</div>








</section>



)


}



export default Hero;