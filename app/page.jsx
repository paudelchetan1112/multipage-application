import Image from "next/image";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { Heart, Smartphone,FlashlightIcon } from "lucide-react";

export default function Home() {
  return (

<div className="max-w-6xl mx-auto px-4 py-12">
  <div className="text-center mb-16">
    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Welcome to myWebsite</h1>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">This is a simple, clean website built with Next.js and Tailwind css. Perfect for beginners learning web development</p>
    <div className="space-x-4">
      <button className="bg-blue-900
       text-white px-3 py-3 rounded-lg hover:bg-blue-700 cursor-pointer transitions-colors font-semibold">Get Started</button>


         <button className="bg-white border border-gray-50 
       text-gray-800 px-3 py-3 rounded-lg hover:bg-gray-150 hover:border-gray-200  cursor-pointer transitions-colors font-semibold">Learn more</button>
    </div>
  </div>
<div className="grid md:grid-cols-3 gap-8 mb-16">
 <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="w-12 h-12  bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4 ">   <AiOutlineThunderbolt className="text-blue-500" /></div>
 
     <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast</h3>
  <p className="italic text-gray-600">
    Built with Modern Tech for Optimal Performance
  </p>
  </div>
  <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="w-12 h-12  bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4 ">   <Heart className="text-green-500"/></div>
 
     <h3 className="text-xl font-semibold text-gray-900 mb-3">Simple</h3>
  <p className="italic text-gray-600">
  Clean and Easy to Understand
  </p>
  </div>


   <div className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200">
    <div className="w-12 h-12  bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4 ">   <Smartphone className="text-purple-500" /></div>
 
     <h3 className="text-xl font-semibold text-gray-900 mb-3">
      Responsive
     </h3>
  <p className="italic text-gray-600">
    Work Perfectly in all devices and screen
  </p>
  </div>
</div>

</div>
    
    
  );
}
