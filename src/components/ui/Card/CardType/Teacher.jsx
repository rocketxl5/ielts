import { LinkBtn } from '@components';
const Teacher = ({ header, body, footer }) => {
  return (
    <div className="rounded-2xl shadow p-4 bg-white flex flex-col gap-4">
      {/* Header + Body side-by-side on small, stacked on md+ */}
      <div className="flex flex-row md:flex-col gap-4">
        {/* Header: 1/4 on mobile, full on md+ */}
        <div className="w-1/4 md:w-full">
          {
            <img
              src="https://storage-school.ieltstaipei.com/ielts-dojo/production/user/5QXZ7HiiF7ER3rLM.png?t=0f58c8a"
              alt="Teacher"
              className="rounded-xl"
            />
          }
        </div>

        {/* Body: 3/4 on mobile, full on md+ */}
        <div className="w-3/4 md:w-full">
          {
            <p>
              Hi! I'm Alice, a certified Mandarin teacher with 10 years of
              experience.
            </p>
          }
        </div>
      </div>

      {/* Footer with two sections */}
      <div className="flex flex-col gap-2">
        {/* Text section */}
        <div>{footer?.text}</div>

        {/* Button section */}
        <div>
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg">
            <p className="text-sm text-gray-600">Available for trial lessons</p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Teacher;
