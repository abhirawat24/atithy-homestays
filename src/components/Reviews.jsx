import { motion } from "framer-motion";


import rev1 from "../assets/grev/rev1.png";
import rev2 from "../assets/grev/rev2.png";
import rev3 from "../assets/grev/rev3.png";



const reviews=[

rev1,
rev2,
rev3

];




function Reviews(){


return(


<section

id="reviews"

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
max-w-6xl
mx-auto
"


>



<div

className="
text-center
mb-16
"

>


<p

className="
text-green-700
font-semibold
tracking-wide
"

>

Guest Experiences

</p>



<h2

className="
text-5xl
font-serif
mt-3
"

>

Google Reviews

</h2>



<p

className="
mt-5
text-gray-600
max-w-xl
mx-auto
"

>

Real experiences shared by our guests.

</p>



</div>






<div

className="
grid
md:grid-cols-3
gap-10
"

>


{

reviews.map((image,index)=>(


<motion.div


key={index}


initial={{
opacity:0,
y:50
}}


whileInView={{
opacity:1,
y:0
}}


viewport={{
once:true
}}



transition={{
delay:index*0.2,
duration:.7
}}


whileHover={{
y:-12,
scale:1.03
}}


className="
bg-white
p-5
rounded-3xl
shadow-xl
"


>



<img


src={image}


alt="Guest review"


className="
w-full
rounded-2xl
"

 />



</motion.div>


))


}



</div>





</div>


</section>


)

}


export default Reviews;