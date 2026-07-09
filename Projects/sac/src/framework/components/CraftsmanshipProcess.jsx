import { FaGem, FaFire, FaHammer } from 'react-icons/fa';
import { GiGoldBar } from 'react-icons/gi';

const CraftsmanshipProcess = () => {
  const steps = [
    {
      icon: <GiGoldBar className="text-4xl text-amber-300" />,
      title: 'Material Selection',
      description: 'Finest Panchaloha metals are chosen with sacred proportion and ritual intent.',
      number: '01',
    },
    {
      icon: <FaHammer className="text-4xl text-amber-300" />,
      title: 'Wax Sculpting',
      description: 'The divine form is shaped in beeswax using inherited tools and steady hands.',
      number: '02',
    },
    {
      icon: <FaFire className="text-4xl text-amber-300" />,
      title: 'Metal Casting',
      description: 'Molten metal is poured during auspicious moments to preserve sanctity and strength.',
      number: '03',
    },
    {
      icon: <FaGem className="text-4xl text-amber-300" />,
      title: 'Final Polishing',
      description: 'A meticulous polishing ritual reveals the brilliance of the completed icon.',
      number: '04',
    },
  ];

  return (
    <section className="px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.25)] sm:p-10 lg:p-14">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">
            Sacred Craftsmanship
          </p>
          <h2 className="font-serif text-3xl text-amber-50 sm:text-4xl">
            A disciplined process shaped by devotion and detail.
          </h2>
          <p className="mt-4 text-lg leading-8 text-amber-50/70">
            Our craftsmanship tradition is grounded in ritual, precision, and an uncompromising commitment to beauty.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group rounded-[1.5rem] border border-amber-400/15 bg-[#100703]/90 p-6 text-center transition hover:-translate-y-1 hover:border-amber-300/40"
            >
              <div className="mb-5 flex items-center justify-between text-left">
                <div className="rounded-full border border-amber-300/25 bg-amber-400/10 p-3 text-amber-200">
                  {step.icon}
                </div>
                <span className="text-sm font-semibold tracking-[0.35em] text-amber-200/70">{step.number}</span>
              </div>
              <h3 className="font-serif text-xl text-amber-50">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-amber-50/70">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipProcess;