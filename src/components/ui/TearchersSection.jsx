import { Link } from 'react-router-dom';
import { Sliders, Sparkles, CalendarCheck, Globe } from 'lucide-react';

export const TeachersSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-white to-slate-100 py-4 px-6 sm:px-12 text-gray-800 rounded-xl shadow-lg">

      <div className="max-w-5xl mx-auto grid sm:gap-10 gap-6 text-center">
        <h2 className="title-lg__center--dark">Meet Your Teachers</h2>
        <div>
        <p className="text-lg text-slate-600 max-w-xl mx-auto">
         Learn from experienced, certified IELTS instructors who understand your goals—and know how to help you reach them.
        </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
          <Feature
            icon={<Sparkles className="w-6 h-6 text-blue-500" />}
            title="Personal Guidance"
          />
          <Feature
            icon={<CalendarCheck className="w-6 h-6 text-green-500" />}
            title="Your Schedule"
          />
          <Feature
            icon={<Globe className="w-6 h-6 text-violet-500" />}
            title="Multilingual Support"
          />

          <Feature
            icon={<Sliders className="w-6 h-6 text-orange-500" />}
            title="Flexible Pricing"
          />
        </div>

     <Link
  to="/teachers"
  className="inline-block w-full mx-auto mt-10 max-w-[500px] px-6 py-3 text-white bg-orange-500 hover:bg-orange-600 rounded-lg text-lg font-semibold shadow-md transition"
>
  Explore Our Teachers →
</Link>

      </div>

      {/* Background Accent */}
      <div className="absolute -z-10 inset-0 bg-[url('/images/students-collage.jpg')] bg-cover bg-center opacity-10 blur-sm pointer-events-none"></div>
    </section>
  );
};

const Feature = ({ icon, title }) => (
  <div className="flex items-center gap-3 text-left sm:text-center sm:flex-col sm:items-center">
    <div className="p-3 bg-white shadow rounded-full">{icon}</div>
    <span className="text-md font-medium text-gray-700">{title}</span>
  </div>
);
