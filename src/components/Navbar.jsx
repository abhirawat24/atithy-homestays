import {useState} from "react";
import {Menu, X} from "lucide-react";

import logo from "../assets/logo.png";



function Navbar(){


const [open,setOpen]=useState(false);



const links=[

{
name:"Home",
href:"#home"
},

{
name:"Rooms",
href:"#rooms"
},

{
name:"Amenities",
href:"#amenities"
},

{
name:"Explore Kumaon",
href:"#explore"
},

{
name:"Reviews",
href:"#reviews"
},

{
name:"Contact",
href:"#contact"
}

];





return(


<nav

className="
fixed
top-0
left-0
w-full
z-50
bg-white/80
backdrop-blur-md
shadow-sm
"


>


<div

className="
max-w-7xl
mx-auto
px-6
py-4
flex
items-center
justify-between
"


>




{/* LEFT SIDE */}


<div

className="
flex
items-center
gap-3
"


>


<img

src={logo}

className="
w-12
h-12
object-contain
"

/>



<div>

<h1 className="
font-bold
text-xl
"

>

Atithy Homestay

</h1>


<p className="
text-xs
text-gray-500
"

>

Kathgodam

</p>


</div>



</div>







{/* DESKTOP LINKS */}


<div

className="
hidden
md:flex
items-center
gap-8
"


>


{

links.map((link)=>(


<a

key={link.name}

href={link.href}

className="
font-medium
text-gray-700
hover:text-green-700
transition
"


>

{link.name}


</a>


))


}



</div>








{/* MOBILE BUTTON */}


<button

onClick={()=>setOpen(!open)}

className="
md:hidden
"


>


{
open ?

<X/>

:

<Menu/>

}


</button>






</div>







{/* MOBILE MENU */}


{

open &&


<div

className="
md:hidden
bg-white
px-6
pb-6
"


>


{

links.map((link)=>(


<a

key={link.name}

href={link.href}

onClick={()=>setOpen(false)}

className="
block
py-3
border-b
"

>


{link.name}


</a>


))


}


</div>


}





</nav>


)


}


export default Navbar;