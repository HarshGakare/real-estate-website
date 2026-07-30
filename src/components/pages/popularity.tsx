"use client"

import CountUp from "react-countup";

const stats = [
  {
    number: 250,
    label: "Properties Listed",
  },
  {
    number: 180,
    label: "Happy Customers",
  },
  {
    number: 4,
    label: "Verified Agents",
  },
  {
    number: 50,
    label: "Cities Covered",
  },
];

export default function Popularity(){
    return(
          <section className="mx-auto bg-gray-50 max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border bg-white p-8 text-center shadow-sm transition duration-300 hover:shadow-lg hover:border-brass-200"
            >
              <h2 className="text-4xl font-bold text-brass-400">
                <CountUp
                end={item.number}
                duration={1.2}
                enableScrollSpy
                scrollSpyOnce
                separator=","
                />
                        +
              </h2>
      
              <p className="mt-2 text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    )
}