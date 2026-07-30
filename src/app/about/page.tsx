import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AboutPage from "@/components/pages/about";


export default function page(){
    return(
          <div className="flex min-h-screen flex-col">
              <Navbar />
              <AboutPage />
              <Footer />

              </div>
    )
}