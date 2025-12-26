import Link from "next/link";
import Image from "next/image";


export default function Hom(){
return(
 
    <section className="h-screen p-50 absolute bg-[url('/hon.png')]  bg-center bg-cover
 bg-repeat flex flex-col   ">
    <div className="absolute inset-0  bg-black/55"></div>
    <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
    <div className="relative flex mb-10 items-center justify-center  ">
    <h1 className="text-white text-7xl font-bold text-center">ENGINEERING PRECISION, DRIVING INNOVATION</h1>
  </div>
  <div className="relative flex mb-10 items-center text-center justify-center ">
  <p> Rack Electro-Mechanical Engineering delivers cutting-edge solutions in <br/> automation, manufacturing, and industrial systems</p>
 </div>
 <div className="flex items-center mb-10 justify-center">
  <button className="relative bg-[#082d53d0] p-2 pl-5 pr-5  border-1 rounded-2xl justify-center">
    <Link href='/services'>Our Services</Link>
  </button>
 </div>
 <div className=" flex items-center justify-center b-10 relative">
  <Image src='/down.png' width={200} height={50} alt='down'/>
 </div></div>
    </section>
) 

}