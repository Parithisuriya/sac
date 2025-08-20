import { FaGem, FaFire, FaHammer, FaWeightHanging } from "react-icons/fa";
import { GiGoldBar } from "react-icons/gi";

const CraftsmanshipProcess = () => {
  const steps = [
    {
      icon: <GiGoldBar className="text-4xl text-amber-400" />,
      title: "Material Selection",
      description: "Handpicking the finest Panchaloha metals (gold, silver, copper, zinc, and iron) in sacred proportions"
    },
    {
      icon: <FaHammer className="text-4xl text-amber-400" />,
      title: "Wax Sculpting",
      description: "Creating the divine form in pure beeswax with traditional tools"
    },
    {
      icon: <FaFire className="text-4xl text-amber-400" />,
      title: "Metal Casting",
      description: "Pouring molten Panchaloha into the sacred mold during auspicious timings"
    },
    {
      icon: <FaGem className="text-4xl text-amber-400" />,
      title: "Final Polishing",
      description: "40 days of hand-polishing to reveal the divine radiance"
    }
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-[#0f0500] to-black">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-serif font-bold text-amber-300 text-center mb-4">
          Sacred Craftsmanship
        </h2>
        <p className="text-center text-amber-200/80 mb-12 max-w-3xl mx-auto">
          Our centuries-old process blends divine inspiration with masterful technique
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-b from-amber-900/20 to-transparent p-8 rounded-xl border border-amber-800/30 hover:border-amber-500/50 transition-all duration-500 group"
            >
              <div className="flex flex-col items-center text-center h-full">
                <div className="mb-6 p-4 bg-amber-900/20 rounded-full group-hover:bg-amber-800/40 transition-all duration-500">
                  {step.icon}
                </div>
                <h3 className="text-xl font-serif text-amber-300 mb-3">{step.title}</h3>
                <p className="text-amber-200/80">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipProcess;