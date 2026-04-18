import { motion } from "framer-motion"


export default function Footer(){
  return(
  <section>
     <footer className="relative overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_66%_at_70%_35%,rgba(13,88,202,0.35),transparent_70%)]"/>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.30),transparent_70%)]"/>
      <div/>

    <motion.div className="relative z-10 px-4 sm:px-8 lg:px-10 py-16 md:py-20 flex flex-col items-center text-center space-y-6"
    initial={{opacity:0 , y:30}}
    whileInView={{opacity:1 , y:0}}
    transition={{duration:0.8}}
    >
      <h1 className="font-semibold leading-none text-center text-white select-none"
      style={{
        fontSize:"clamp(3rem , 5vw ,14rem)",
        letterSpacing:"o.02em",
        lineHeight:0.9,
        padding:"0 3vw",
        whiteSpace:"nowrap",
        textShadow: "0 2px 18px rgba(0,0,0,0.45)"
      }}
      >Kamal Yadav</h1>
      <div className="h-[3px] w-24 md:w-32 rounded-full bg-linear-to-r from-[#0d58cc] via-cyan-300 to-emerald-400"/>

      <p className="text-gray-300 italic max-w-xl">"Success is When preparation meets opportunity."</p>
<p className="text-xs text-gray-400">
  &copy; {new Date().getFullYear()} kamal Yadav. All rights Reserved.
</p>
    </motion.div>

   </footer>

  </section>
    
  
  )
}