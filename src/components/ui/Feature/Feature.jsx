import { Button, Icon } from '@components';
export const Feature = ({ hook, features, button }) => {
  const { label, ...rest } = button;
  return (
    <div className="max-w-5xl mx-auto grid sm:gap-10 gap-6 text-center">
      <div>
        <p className="text-lg text-slate-600 max-w-xl mx-auto">{hook}</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
        {features.map((feature, i) => {
          const { text, ...rest } = feature;
          return (
            <div
              key={i}
              className="flex items-center gap-3 text-left sm:text-center sm:flex-col sm:items-center"
            >
              <div className="p-3 bg-white shadow rounded-full">
                <Icon.Lucide {...rest} />
              </div>
              <span className="text-md font-medium text-gray-700">{text}</span>
            </div>
          );
        })}
      </div>
      <div className="mb-8">
        <Button.Root {...rest} size={null}>
          {label}
        </Button.Root>
      </div>
    </div>
  );
};
