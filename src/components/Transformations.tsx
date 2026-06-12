import React, { useState } from 'react';
import { Quote, Sparkles, TrendingUp, Award, Clock } from 'lucide-react';
import { Transformation, Testimonial } from '../types';

interface TransformationsProps {
  transformations: Transformation[];
  testimonials: Testimonial[];
  themeColor: string;
}

export default function Transformations({ transformations, testimonials, themeColor }: TransformationsProps) {
  // Let's create a beautiful custom slider state for each transformation item
  const [sliderPositions, setSliderPositions] = useState<{ [key: string]: number }>({
    'trans-1': 50,
    'trans-2': 50,
  });

  const handleSliderChange = (id: string, value: number) => {
    setSliderPositions(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <section id="transformations" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background ambient circular grids */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/10">
            Proven Results
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-sans">
            LEGITIMATE TRANSFORMATIONS
          </h2>
          <div className="h-1 w-20 bg-amber-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-lg text-zinc-400">
            No magic filters, no unrealistic promises. Just structured workout science, optimal nutrition coaching, and persistent effort yielding life-altering physical changes.
          </p>
        </div>

        {/* Interactive Before & After sliders! */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {transformations.map((trans) => {
            const currentPos = sliderPositions[trans.id] !== undefined ? sliderPositions[trans.id] : 50;

            return (
              <div 
                key={trans.id} 
                className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6 flex flex-col md:flex-row gap-8 shadow-xl hover:border-zinc-700 transition-all duration-300"
              >
                {/* Before-After Interactive Image Container */}
                <div className="w-full md:w-72 flex flex-col gap-2">
                  <div className="relative h-80 rounded-xl overflow-hidden select-none border border-zinc-700">
                    {/* After Image (Background) */}
                    <img 
                      src={trans.afterImg} 
                      alt={`${trans.name} After`} 
                      className="absolute inset-0 w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-3 right-3 bg-zinc-950/80 backdrop-blur-sm border border-zinc-750 px-2 py-0.5 rounded text-[10px] uppercase font-bold text-emerald-400 font-mono tracking-wider z-20">
                      AFTER
                    </div>

                    {/* Before Image (Clipping Mask based on slider position) */}
                    <div 
                      className="absolute inset-0 w-full h-full object-cover overflow-hidden transition-all duration-75"
                      style={{ width: `${currentPos}%` }}
                    >
                      <img 
                        src={trans.beforeImg} 
                        alt={`${trans.name} Before`} 
                        className="absolute inset-0 w-full h-full object-cover max-w-none"
                        style={{ width: '288px', height: '320px' }} // fixed scale to avoid resizing inside clip
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-3 left-3 bg-zinc-950/80 backdrop-blur-sm border border-zinc-750 px-2 py-0.5 rounded text-[10px] uppercase font-bold text-red-400 font-mono tracking-wider z-20">
                        BEFORE
                      </div>
                    </div>

                    {/* Slider bar overlay line */}
                    <div 
                      className="absolute top-0 bottom-0 w-0.5 bg-white z-30 cursor-ew-resize"
                      style={{ left: `${currentPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -left-3 w-6.5 h-6.5 rounded-full bg-white border border-zinc-900 shadow-md flex items-center justify-center pointer-events-none">
                        <span className="text-zinc-900 font-bold text-[10px]">⇄</span>
                      </div>
                    </div>
                  </div>

                  {/* Range slider input control */}
                  <div className="flex items-center gap-2 mt-2 px-1">
                    <span className="text-[10px] text-zinc-500 font-mono uppercase">Drag slider to compare:</span>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={currentPos} 
                      onChange={(e) => handleSliderChange(trans.id, parseInt(e.target.value))}
                      className="flex-1 accent-amber-500 h-1 bg-zinc-800 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

                {/* Client Story details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-white">{trans.name}</h3>
                      <span className="text-xs text-zinc-400">({trans.age} yrs old)</span>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-amber-500 font-semibold mb-4">
                      <Sparkles className="h-3 w-3" />
                      <span>Goal: {trans.goal}</span>
                    </div>

                    <p className="text-zinc-300 text-sm italic relative pl-4 border-l border-zinc-700 font-serif leading-relaxed mb-4">
                      "{trans.quote}"
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-800 font-mono text-xs">
                    <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                      <div className="text-zinc-500 text-[10px] uppercase">Duration</div>
                      <div className="text-white font-bold flex items-center gap-1 mt-0.5">
                        <Clock className="h-3 w-3 text-amber-500" />
                        {trans.duration}
                      </div>
                    </div>
                    <div className="bg-zinc-950 p-2.5 rounded border border-zinc-805">
                      <div className="text-zinc-500 text-[10px] uppercase">Metirc improvements</div>
                      <div className="text-emerald-400 font-bold mt-0.5 text-[11px] truncate">
                        {trans.weightLoss || trans.muscleGained}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Traditional Testimonials & Reviews Grid */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold tracking-tight text-white uppercase text-center flex items-center justify-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              WHAT OUR ATHLETES SAY
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-200"
              >
                <div>
                  <div className="flex gap-1 mb-4 text-amber-500">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i} className="text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-zinc-300 text-sm italic leading-relaxed mb-6 font-serif">
                    "{test.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                  <img 
                    src={test.image} 
                    alt={test.name} 
                    className="w-10 h-10 rounded-full object-cover border border-zinc-700"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{test.name}</h4>
                    <p className="text-[11px] text-zinc-500 font-mono uppercase">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
