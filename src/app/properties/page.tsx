import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Properties from "@/components/pages/properties";


export default function page (){
    return(
         <div className="flex flex-col">
            <Navbar />
<Properties />
<Footer />
         </div>
        
    )
}