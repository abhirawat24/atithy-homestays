import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin } from "lucide-react";

import { sendWhatsApp } from "../utils/whatsapp";



function Footer(){



const scrollToSection=(id)=>{

const section=document.getElementById(id);

if(section){

section.scrollIntoView({
behavior:"smooth"
});

}

};






return (



<footer


className="
bg-[#111827]
text-white
pt-14
sm:pt-20
pb-8
"


>








<div


className="
max-w-7xl
mx-auto
px-5
sm:px-6
grid
grid-cols-1
md:grid-cols-3
gap-10
md:gap-12
"


>









{/* Brand */}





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
duration:.6
}}



>





<h2


className="
text-3xl
sm:text-4xl
font-serif
"


>


Atithy


<span className="font-light">

Home Stays

</span>


</h2>









<p


className="
mt-5
sm:mt-6
text-white/70
leading-relaxed
text-sm
sm:text-base
"


>


A peaceful stay in the heart of Kumaon.
Experience comfort, nature and warm hospitality.


</p>









<a



href="https://maps.app.goo.gl/foMsLsi35ruAtEhA7"


target="_blank"


className="
flex
items-center
gap-3
mt-6
sm:mt-8
text-white/80
hover:text-white
transition
text-sm
sm:text-base
"


>



<MapPin size={20}/>



Kathgodam, Uttarakhand



</a>








</motion.div>















{/* Quick Links */}






<div>




<h3


className="
text-xl
font-serif
mb-5
"


>


Quick Links


</h3>









<div


className="
flex
flex-col
gap-4
text-white/70
"


>








<button

onClick={()=>scrollToSection("home")}


className="
text-left
hover:text-white
transition
py-1
"


>

Home

</button>







<button

onClick={()=>scrollToSection("rooms")}


className="
text-left
hover:text-white
transition
py-1
"


>

Rooms

</button>








<button

onClick={()=>scrollToSection("amenities")}


className="
text-left
hover:text-white
transition
py-1
"


>

Amenities

</button>








<button

onClick={()=>scrollToSection("explore")}


className="
text-left
hover:text-white
transition
py-1
"


>

Explore Kumaon

</button>








<button

onClick={()=>scrollToSection("reviews")}


className="
text-left
hover:text-white
transition
py-1
"


>

Reviews

</button>






</div>






</div>














{/* Contact */}









<div>




<h3


className="
text-xl
font-serif
mb-5
"


>


Contact


</h3>









<a



href="tel:+919639955590"



className="
flex
items-center
gap-3
text-white/80
hover:text-white
mb-5
transition
py-2
text-sm
sm:text-base
"


>


<Phone size={20}/>



+91 9639955590



</a>











<button



onClick={()=>sendWhatsApp(

"Hello, I want to enquire about Atithy Homestay"

)}



className="
flex
items-center
gap-3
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



<MessageCircle size={20}/>



WhatsApp Enquiry



</button>









</div>











</div>
















{/* Bottom */}








<div


className="
mt-12
sm:mt-16
pt-6
border-t
border-white/20
text-center
text-white/60
text-xs
sm:text-sm
px-4
"


>



<p>


© {new Date().getFullYear()} Atithy Home Stays.
All Rights Reserved.


</p>









<div


className="
mt-4
flex
justify-center
gap-2
flex-wrap
"


>


<span>

Designed & Developed by

</span>








<a



href="https://www.linkedin.com/in/abhishekrawat24/"


target="_blank"



rel="noopener noreferrer"



className="
text-white
font-semibold
hover:text-green-300
transition
"


>


Abhishek Rawat


</a>






</div>








</div>








</footer>


)

}


export default Footer;