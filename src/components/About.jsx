import {motion} from "framer-motion";
import {MapPin, Heart, Mountain} from "lucide-react";
import {sendWhatsApp} from "../utils/whatsapp";
import secImage from "../assets/sec.png";
function About(){
return(
<section
id="about"

className="
py-20
px-5
md:py-28
md:px-6
bg-white
"
>

<div


className="
max-w-7xl
mx-auto
grid
grid-cols-1
md:grid-cols-2
gap-10
md:gap-14
items-center
"


>







{/* LEFT SIDE */}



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
duration:.8
}}


>



<p


className="
text-green-700
font-semibold
tracking-wide
text-sm
sm:text-base
"


>


Welcome To Atithy Homestay


</p>






<h2


className="
text-3xl
sm:text-4xl
md:text-5xl
font-serif
font-bold
mt-4
leading-tight
"


>


A Comfortable Stay

<br className="hidden sm:block"/>

With The Warmth

<br className="hidden sm:block"/>

Of Kumaon Hospitality


</h2>








<p


className="
mt-5
sm:mt-6
text-gray-600
text-base
sm:text-lg
leading-relaxed
"


>


Located in Kathgodam, Atithy Homestay
offers a peaceful and comfortable stay
for travellers exploring the beauty of
Nainital district.


<br/>
<br/>


With clean rooms, essential facilities,
and a welcoming atmosphere, we make
sure your journey begins with comfort
and ends with beautiful memories.


</p>









<div


className="
mt-7
sm:mt-8
space-y-4
"


>







<div

className="
flex
gap-3
sm:gap-4
items-start
"


>


<MapPin

size={22}

className="text-green-700 shrink-0"

/>


<p

className="
text-sm
sm:text-base
"

>


Convenient location near Kathgodam Railway Station


</p>


</div>










<div

className="
flex
gap-3
sm:gap-4
items-start
"


>


<Mountain

size={22}

className="text-green-700 shrink-0"

/>


<p

className="
text-sm
sm:text-base
"

>


Perfect base to explore Nainital, Bhimtal & Kumaon


</p>


</div>










<div


className="
flex
gap-3
sm:gap-4
items-start
"


>


<Heart

size={22}

className="text-green-700 shrink-0"

/>


<p

className="
text-sm
sm:text-base
"

>


A stay that feels like home


</p>


</div>

</div>
<button
onClick={()=>sendWhatsApp(
"Hello, I want to enquire about staying at Atithy Homestay"
)}
className="
mt-8
sm:mt-10
bg-green-700
text-white
px-7
py-4
min-w-[160px]
rounded-full
hover:bg-green-800
transition
shadow-lg
text-sm
sm:text-base
"
>
Enquire About Stay
</button>
</motion.div>
{/* RIGHT SIDE IMAGE */}
<motion.div
initial={{
opacity:0,
scale:.95
}}
whileInView={{
opacity:1,
scale:1
}}
transition={{
duration:.8
}}
className="
relative
w-full
"
>
<div
className="
bg-[#faf8f3]
rounded-[30px]
sm:rounded-[40px]
p-4
sm:p-6
shadow-xl
"
>
<div
className="
rounded-[25px]
sm:rounded-[35px]
overflow-hidden
relative
"
>
<img
src={secImage}
alt="Atithy Homestay"
className="
w-full
h-[380px]
sm:h-[450px]
md:h-[500px]
object-cover
"
/>
<div
className="
absolute
bottom-0
left-0
right-0
bg-black/40
backdrop-blur-sm
p-5
sm:p-8
text-white
"
>
<h3
className="
text-2xl
sm:text-3xl
font-serif
"
>
Atithy Homestay
</h3>
<p
className="
mt-2
italic
text-sm
sm:text-base
text-white/90
"
>
"Atithi Devo Bhava"
</p>
</div>
</div>
</div>
</motion.div>
</div>
</section>
)
}
export default About;