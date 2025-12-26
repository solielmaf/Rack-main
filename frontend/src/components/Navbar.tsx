'use client'


import React,{useState} from "react";
import Link from "next/link";
import Image from "next/image";


export default function Navbar () {
    const [isOpen, setIsOpen] = useState (false);

    return(
        <div className=" fixed top-0 left-0 w-full z-50 flex p-5 pt-2 pb-0 items-center justify-between gap -10  max-w-5xl  m-0">
            <div className="flex-shrink-0">
            <Image  alt="Rack" width={100} height={100} src="/ra.png" priority/>
            </div> 
            <nav className="flex justify-center border-white border-1 p-2 items-center gap-15 pr-15 pl-15 rounded-4xl">
                <Link href='/'>Home</Link>
                <Link href='/About'>About</Link>
                <Link href='/Services'>Services</Link>
                <Link href='/Project'>Project</Link>
                <Link href='/Contact'>Contact</Link>


            </nav>

        </div>
    )





}

