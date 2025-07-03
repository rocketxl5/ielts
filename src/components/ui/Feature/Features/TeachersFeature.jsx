import { Button, Icon } from '@components';
import { useProfileContext } from '@contexts';

export const TeachersFeature = () => {
  const { teachers } = useProfileContext();
  const { feature } = teachers;
  const { icons, button, hook, title } = feature;
  const { label, ...rest } = button;

  return (
    <div className="max-w-5xl mx-auto grid sm:gap-10 gap-6 text-center">
      <div>
        <p className="text-lg text-slate-600 max-w-xl mx-auto">{hook}</p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
        {icons.map((icon, i) => {
          const { text, ...rest } = icon;
          return (
            <div
              key={i}
              className="flex items-center gap-3 text-center flex-col"
            >
              <div className="p-3 bg-white shadow rounded-full">
                <Icon.Lucide {...rest} />
              </div>
              <span className="text-md font-medium text-gray-700">{text}</span>
            </div>
          );
        })}
      </div>
      <div className="my-8">
        <Button.Base {...rest} size={null}>
          {label}
        </Button.Base>
      </div>
    </div>
  );
};
