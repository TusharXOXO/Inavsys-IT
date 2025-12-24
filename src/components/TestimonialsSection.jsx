import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "Inavsys transformed our entire IT infrastructure. Their expertise in cloud migration and automation saved us 40% in operational costs. Outstanding service!",
      name: "Sarah Johnson",
      role: "CTO, TechCorp Industries",
      rating: 5,
      image: "SJ"
    },
    {
      text: "Working with Inavsys has been a game-changer for our business. Their cybersecurity solutions gave us peace of mind and their support team is incredibly responsive.",
      name: "Michael Chen",
      role: "CEO, DataSecure Inc",
      rating: 5,
      image: "MC"
    },
    {
      text: "The custom software solution Inavsys developed for us exceeded all expectations. They understood our needs perfectly and delivered on time and within budget.",
      name: "Emily Rodriguez",
      role: "Director of Operations, Global Logistics",
      rating: 5,
      image: "ER"
    },
    {
      text: "Inavsys's IT consulting services helped us streamline our operations and reduce costs significantly. Their team is professional, knowledgeable, and always available.",
      name: "David Park",
      role: "VP Technology, FinanceFlow",
      rating: 5,
      image: "DP"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-slate-900 py-20 px-6 overflow-hidden">
      <div className="container mx-auto max-w-4xl">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-purple-400 uppercase bg-purple-400/10 rounded-full">
            Client Success Stories
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Don't just take our word for it — hear from businesses that have transformed with Inavsys.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">

            {/* Decorative Quote Icon */}
            <Quote className="absolute top-10 right-10 w-24 h-24 text-slate-700/30 -z-0" />

            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="text-xl md:text-2xl text-slate-100 leading-relaxed mb-8 italic">
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {testimonials[currentIndex].image}
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg leading-none">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-purple-400 text-sm mt-1">
                    {testimonials[currentIndex].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-slate-700">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 ease-out"
                style={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex gap-4">
              <button
                onClick={prevTestimonial}
                className="p-3 rounded-full border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white transition-all shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 rounded-full border border-slate-700 text-slate-400 hover:bg-slate-800 hover:text-white transition-all shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Dot Pagination */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                    ? 'w-10 bg-purple-500'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;