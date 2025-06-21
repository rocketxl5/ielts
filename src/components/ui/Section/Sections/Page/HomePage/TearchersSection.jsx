import { Link } from 'react-router-dom';
import { Sparkles, CalendarCheck, Globe } from 'lucide-react';

export const TeachersSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-white to-slate-50 py-16 px-6 sm:px-12 text-gray-800">
      <div className="max-w-5xl mx-auto grid gap-10 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Meet Your Mentors
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
          Unlock success with the right guide. Our mentors get your goals—and help you get there.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
          <Feature icon={<Sparkles className="w-6 h-6 text-blue-500" />} title="Personal Guidance" />
          <Feature icon={<CalendarCheck className="w-6 h-6 text-green-500" />} title="Your Schedule" />
          <Feature icon={<Globe className="w-6 h-6 text-violet-500" />} title="Multilingual Support" />
        </div>

        <Link
          to="/teachers"
          className="inline-block mt-10 px-6 py-3 text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl text-lg font-semibold shadow-md transition"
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