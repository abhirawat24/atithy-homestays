import {motion} from "framer-motion";
import {
Phone,
MessageCircle,
MapPin
} from "lucide-react";

import {sendWhatsApp} from "../utils/whatsapp";



function Contact(){


return(


<section

id="contact"

className="
py-20
px-5
md:py-28
md:px-6
bg-white
"

>


<div className="
max-w-6xl mx-auto
"


>


<motion.div


initial={{
opacity:0,
y:40
}}


whileInView={{
opacity:1,
y:0
}}


transition={{
duration:.7
}}



className="
text-center mb-14
"


>


<p className="
text-green-700
font-semibold
"

>

Get In Touch

</p>



<h2 className="
text-5xl
font-bold
mt-3
"

>

Contact Atithy Homestay

</h2>



<p className="
mt-5
text-gray-600
"

>

Have questions about rooms, availability,
or your journey? We are happy to help.

</p>



</motion.div>






<div className="
grid md:grid-cols-2
gap-10
"

>




{/* LEFT CARD */}

<motion.div


initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.7
}}


className="
bg-white
rounded-3xl
p-10
shadow-xl
"


>


<h3 className="
text-3xl
font-bold
"

>

Stay Connected

</h3>



<div className="
mt-8 space-y-6
"


>


<div className="
flex gap-4
items-center
"


>

<Phone
className="text-green-700"
/>


<div>

<p className="
font-semibold
">

Call Us

</p>

<p>

+91 9639955590

</p>


</div>


</div>





<div className="
flex gap-4
items-center
"


>

<MapPin
className="text-green-700"
/>


<div>

<p className="
font-semibold
">

Location

</p>

<p>

Kathgodam, Uttarakhand

</p>


</div>


</div>





<div className="
flex gap-4
items-center
"


>

<MessageCircle
className="text-green-700"
/>


<div>

<p className="
font-semibold
">

WhatsApp

</p>

<p>

Quick room enquiries

</p>


</div>


</div>



</div>





<div className="
mt-10
flex gap-4
flex-wrap
"

>


<button

onClick={()=>sendWhatsApp(
"Hello, I want to enquire about Atithy Homestay"
)}

className="
bg-green-700
text-white
px-7
py-3
rounded-full
flex gap-2
items-center
"

>

<MessageCircle size={20}/>

WhatsApp

</button>





<a

href="tel:+919639955590"

className="
border-2
border-green-700
px-7
py-3
rounded-full
flex gap-2
items-center
"

>

<Phone size={20}/>

Call

</a>



</div>





</motion.div>









{/* RIGHT SIDE */}

<motion.div


initial={{
opacity:0,
x:40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
duration:.7
}}


className="
rounded-3xl
bg-green-900
text-white
p-10
shadow-xl
"


>



<h3 className="
text-3xl
font-bold
"

>

Plan Your Stay

</h3>



<p className="
mt-5
text-white/80
leading-relaxed
"

>

Whether you are visiting Nainital,
Bhimtal, Sattal or exploring Kumaon,
Atithy Homestay is ready to welcome you.

</p>




<div className="
mt-10
bg-white/10
rounded-2xl
p-6
"


>


<p className="
text-2xl
font-semibold
"

>

"Atithi Devo Bhava"

</p>


<p className="
mt-3
text-white/70
"

>

Every guest is welcomed with warmth
and care.

</p>


</div>





</motion.div>






</div>



</div>


</section>


)


}



export default Contact;