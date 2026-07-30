import SectionAnimation from "../animation/sectionanimation";
import TextAnimation from "../animation/textanimation";


const services = [
  {
    title: "Rent Property",
    description:
      "Find rental homes, apartments, offices, and commercial spaces that match your budget and lifestyle.",
    bg: "bg-brass-200",
    hoverBg: "group-hover:bg-brass-600",
    iconColor: "text-black",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M3 10L12 3L21 10V20H3V10Z" />
      </svg>
    ),
  },
  {
    title: "Sell Property",
    description:
      "Get the best market value with our professional selling strategy.",
    bg: "bg-green-100",
    hoverBg: "group-hover:bg-green-600",
    iconColor: "text-green-600",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M12 2V22M5 7H19M5 17H19" />
      </svg>
    ),
  },
  {
    title: "Lease Commercial Space",
    description:
      "Explore offices, retail shops, warehouses, and commercial buildings for long-term business growth.",
    bg: "bg-purple-100",
    hoverBg: "group-hover:bg-purple-600",
    iconColor: "text-purple-600",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="8" r="3" />
        <path d="M6 21C6 17.7 8.7 15 12 15C15.3 15 18 17.7 18 21" />
      </svg>
    ),
  },
  {
    title: "Property Management",
    description:
      "Hassle-free maintenance, tenant management, and rental services.",
    bg: "bg-orange-100",
    hoverBg: "group-hover:bg-orange-500",
    iconColor: "text-orange-500",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M12 8V12L15 15" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Property Valuation",
    description:
      "Get an accurate market valuation based on current trends to make informed selling or renting decisions.",
    bg: "bg-red-100",
    hoverBg: "group-hover:bg-red-500",
    iconColor: "text-red-500",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M3 12H21M12 3V21" />
      </svg>
    ),
  },
  {
    title: "Legal Assistance",
    description:
      "Documentation, verification, and legal support for secure transactions.",
    bg: "bg-cyan-100",
    hoverBg: "group-hover:bg-cyan-600",
    iconColor: "text-cyan-600",
    hoverIcon: "group-hover:text-white",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path d="M5 12L10 17L20 7" />
      </svg>
    ),
  },
];


export default function ServiceSection(){
    return(
<section className="py-24 bg-gray-50 z-90">
  <div className="max-w-7xl mx-auto px-6 lg:px-8">

  
    <div className="text-center max-w-2xl mx-auto mb-16">
      
        <SectionAnimation initialY={20} delay={0} duration={1.2} amount={0.1}>
  <span className="text-brass-400 font-semibold uppercase tracking-wider">
        Our Services
      </span>
        </SectionAnimation>

      <TextAnimation text='Everything You Need to Find Your Dream Home' className="text-4xl  TagTextBold text-gray-900 mt-3">
        
      </TextAnimation>
    </div>


<div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
  {services.map((service,index) => (
    <SectionAnimation key={index} initialY={30} delay={0.2*index}>
    <div
      key={service.title}
      className="group rounded-3xl bg-white p-4 shadow-sm transition duration-300 hover:shadow-xl border border-brass-200"
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${service.bg} ${service.hoverBg}`}
      >
        <div className={`${service.iconColor} ${service.hoverIcon}`}>
          {service.icon}
        </div>
      </div>

      <h3 className="TagTextBold mt-6 text-xl  text-gray-900">
        {service.title}
      </h3>

      <p className="BodyText mt-3 text-gray-600">
        {service.description}
      </p>
    </div>
    </SectionAnimation>
  ))}
</div>
  </div>
</section>
    )
}