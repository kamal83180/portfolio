import { useEffect, useRef, useState } from "react";
import OverlayMeanu from "./OverlayMenu";
import { FiMenu } from "react-icons/fi";
import logo from "../assets/logo.png.png"

export default function Navbar(){
  const [menuOpen , setMenuOpen] = useState(false);
  const [visible , setVisible] = useState(true);
  const [ forceVisible , setForceVisible] = useState(false);


  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  useEffect(()=>{
    const homeSection = document.querySelector("#home");
    const observer = new IntersectionObserver(
      ([entry]) =>{
         if(entry.isIntersecting){
          setForceVisible(true);
          setVisible(true);

         }
         else{
          setForceVisible(false); 
         }
      },{threshold : 0.1}
    )
    if(homeSection) observer.observe(homeSection);
    return () =>{
      if(homeSection) observer.observe(homeSection);
    }

  } ,[] )

  useEffect(()=>{
    const handleSrcoll = () =>{
      if(forceVisible){
        setVisible (true);
        return
      }
const currentSrcollY = window.scrollY;
if(currentSrcollY> lastScrollY.current){
   setVisible(false)
} else{
  setVisible(true)

  if(timerId.current) clearTimeout(timerId.current);
  timerId.current = setTimeout(()=> {
    setVisible(false);
  },3000)
}
   lastScrollY.current = currentSrcollY

    }

    window. addEventListener("scroll" , handleSrcoll,{passive:true})
    return () =>{
      window.removeEventListener("scroll" , handleSrcoll)
      if(timerId .current) clearTimeout(timerId.current);

    }
  } ,[forceVisible])




  return(
    <>
   
   <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"} `}>
 <div className="flex items-center ">
   {/* logo lagna h  */}
   <img src={logo} alt="" className="w-8 h-8" />

 <div className="text-2xl font-bold text-white hidden sm:block">KAMAL</div>
 </div>

<div className="block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2 ">
<button onClick={() => setMenuOpen(true)}
className="text-white text-3xl focus:outline-none"
aria-label="open Menu"
 >
  <FiMenu />

</button>
</div>

<div className="hidden lg:block">
  <a href="#contact" className=" bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-medium shadow-lg hover:opacity-90 transition-opacity duration-300  ">Reach Out</a>

</div>


    </nav>
    <OverlayMeanu isOpen = {menuOpen} onClose = {() => setMenuOpen(false)} />
    </>
  )
}