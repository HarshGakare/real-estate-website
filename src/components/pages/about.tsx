

import Link from "next/link";
import {
  Building2,
  ShieldCheck,
  Users,
  BadgeCheck,
  Home,
  Search,
  Handshake,
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import SectionAnimation from "../animation/sectionanimation";
import TextAnimation from "../animation/textanimation";

export const metadata = {
  title: "About Us | Property Buy & Sell",
  description:
    "Learn more about our real estate platform for buying, selling, and renting residential and commercial properties.",
};



const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "Every listing goes through a verification process to help buyers and sellers connect with confidence.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Listings",
    description:
      "We focus on authentic property listings with complete information and accurate pricing.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Our dedicated support team helps users throughout the buying, selling, and renting journey.",
  },
  {
    icon: Globe,
    title: "Wide Coverage",
    description:
      "Browse residential, commercial, plots, villas, apartments, and investment properties across multiple cities.",
  },
];

const services = [
  "Buy Residential Properties",
  "Sell Your Property",
  "Rent Apartments & Houses",
  "Commercial Property Listings",
  "Verified Real Estate Agents",
  "Property Price Insights",
  "Property Comparison",
  "Schedule Property Visits",
  "Home Loan Assistance",
  "Legal Documentation Support",
];


export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brass-600 via-brass-500 to-brass-400 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-2xl">
            <SectionAnimation initialX={-10} delay={0} >
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur BodyText">
              About Our Platform
            </span>
            </SectionAnimation>

            <TextAnimation text="Helping People Buy, Sell & Rent Properties With Confidence" className="mt-6 text-4xl font-bold leading-tight md:text-6xl TagText" ></TextAnimation>

 <SectionAnimation initialY={10} delay={1} >
            <p className="mt-6 text-lg  text-brass-100 BodyText">
              We are a modern real estate platform that connects buyers,
              sellers, property owners, and trusted real estate agents through
              secure, transparent, and easy-to-use technology.
            </p>
            </SectionAnimation>

            <div className="mt-10 flex flex-wrap gap-4">
               <SectionAnimation initialY={10} delay={1.2} >
              <Link
                href="/properties"
                className="rounded-lg bg-ink-800 px-6 py-3 font-semibold text-brass-700 transition hover:opacity-90"
              >
                Browse Properties
              </Link>
              </SectionAnimation>
   <SectionAnimation initialY={10} delay={1.4} >
              <Link
                href="/agents"
                className="rounded-lg border border-ink-800 px-6 py-3 font-semibold transition text-ink-800 hover:text-brass-700"
              >
                Contact Agents
              </Link>
              </SectionAnimation>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-8">
          <div>
                <SectionAnimation initialX={-10} delay={0} >
            <span className="text-sm font-semibold uppercase tracking-wide text-brass-400">
              Who We Are
            </span>
            </SectionAnimation>

            <TextAnimation text="Your Trusted Real Estate Partner" className="mt-3 text-4xl font-bold TagTextBold" ></TextAnimation>


            <SectionAnimation initialY={10} delay={0.6} >
            <p className="mt-6 text-gray-400 ">
              Our mission is to simplify the property buying and selling
              experience. Whether you're purchasing your dream home, investing
              in commercial real estate, renting an apartment, or selling a
              property, our platform provides everything you need in one place.
            </p>
            </SectionAnimation>
   <SectionAnimation initialY={10} delay={0.8} >
            <p className="mt-4 text-gray-400 ">
              We combine modern technology with verified listings, trusted real
              estate professionals, transparent pricing, and dedicated customer
              support to make every property transaction simple and secure.
            </p>
</SectionAnimation>
            <div className="mt-8 grid gap-4">
              {[
                "Verified Property Listings",
                "Trusted Real Estate Agents",
                "Secure Buyer & Seller Communication",
                "Modern Search & Filter System",
                "Fast Customer Support",
              ].map((item,index) => (
                   <SectionAnimation key={index}  initialX={-10} delay={0.3*(index+4)} >
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-green-400" />
                  <span>{item}</span>
                </div>
                </SectionAnimation>
              ))}
            </div>
          </div>

                 <SectionAnimation initialX={110} delay={1.8} >
          <div className="rounded-3xl bg-white p-10 shadow-lg">
            <Building2 className="h-14 w-14 text-brass-400" />


            <h3 className="mt-6 text-2xl font-bold TagTextBold">
              Our Mission
            </h3>

            <p className="mt-4 text-gray-400 ">
              To create the most trusted digital marketplace where people can
              buy, sell, and rent properties with complete transparency,
              convenience, and confidence.
            </p>

            <h3 className="mt-10 text-2xl font-bold TagTextBold">
              Our Vision
            </h3>

            <p className="mt-4 text-gray-400 ">
              To become the leading real estate platform by delivering
              innovative technology, trusted property information, and
              exceptional customer experiences worldwide.
            </p>
          </div>
           </SectionAnimation>
        </div>
       
      </section>


      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="text-center">
          <SectionAnimation initialY={20} delay={0} >
          <span className="text-sm font-semibold uppercase tracking-wide text-brass-400">
            Why Choose Us
          </span>
           </SectionAnimation>

              <TextAnimation text=" Built Around Trust & Quality" className="mt-3 text-4xl font-bold TagTextBold" />

        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {values.map((item,index) => {
            const Icon = item.icon;

            return (
              <SectionAnimation key={index} initialY={40} delay={0.2*index} >
              <div
                key={item.title}
                className="rounded-2xl border p-8 transition hover:-translate-y-1 hover:shadow-xl hover:border-brass-400"
              >
                <div className="inline-flex rounded-xl bg-brass-100 p-4">
                  <Icon className="h-7 w-7 text-brass-400" />
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-400 text-sm">
                  {item.description}
                </p>
              </div>
              </SectionAnimation>
            );
          })}
        </div>
      </section>

  
      <section className="bg-brass-50">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="text-center">
                <SectionAnimation initialY={40} delay={0} >
            <span className="text-sm font-semibold uppercase tracking-wide text-brass-400">
              What We Offer
            </span>
</SectionAnimation>

<TextAnimation text="Complete Real Estate Solutions"  className="mt-3 text-4xl TagTextBold"/>

          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service,index) => (
                  <SectionAnimation key={index} initialY={40} delay={0.2*index} >
              <div
                key={service}
                className="flex items-center gap-3 rounded-xl bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="h-5 w-5 text-green-400" />
                <span>{service}</span>
              </div>
              </SectionAnimation>
            ))}
          </div>
        </div>
      </section>



  
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brass-400 to-brass-600 p-10 text-white lg:p-16">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <TextAnimation text="Ready to Find Your Dream Property?" className="text-4xl TagTextBold"/>
          

        <SectionAnimation initialY={20} delay={0.6} >
              <p className="mt-5 text-blue-100 ">
                Whether you're buying your first home, selling a property, or
                investing in real estate, we're here to help every step of the
                way.
              </p>
              </SectionAnimation>


                 <SectionAnimation initialY={20} delay={0.8} >
              <Link
                href="/properties"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-ink-800 transition hover:bg-gray-100"
              >
                Explore Properties
                <ArrowRight className="h-5 w-5" />
              </Link>
              </SectionAnimation>
            </div>

            <div className="space-y-6">
              
                 <SectionAnimation initialX={20} delay={1} >
              <div className="flex items-center gap-4">
                <Phone className="h-6 w-6" />
                <span>+1 (234) 567-8900</span>
              </div>
              </SectionAnimation>

<SectionAnimation initialX={20} delay={1.1} >
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6" />
                <span>support@example.com</span>
              </div>
                 </SectionAnimation>

<SectionAnimation initialX={20} delay={1.2} >
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6" />
                <span>123 Business Street, Your City, Country</span>
              </div>
                 </SectionAnimation>
<SectionAnimation initialX={20} delay={1.3} >
              <div className="flex items-center gap-4">
                <Clock className="h-6 w-6" />
                <span>Monday - Saturday | 9:00 AM - 6:00 PM</span>
              </div>
                 </SectionAnimation>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}