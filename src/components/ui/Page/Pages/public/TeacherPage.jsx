import { Section, Grid } from '@components';
import { Page } from '@pages';
import { useTeacherProfile } from '@hooks';

const TeacherPage = () => {
  const profile = useTeacherProfile();
  // console.log(profile);

  const { image, about, rates, link, buttons } = profile;
  const { name, bio, country } = about;
  return (
    <Page hastitle={false}>
      <Grid.Grid3>
        {/* Left — Name, Country, Image */}
        <div className="flex flex-col items-center gap-4">
          <img
            src={image?.src}
            alt={image?.alt || name}
            className="w-32 h-32 rounded-full shadow-md object-cover"
          />
          <h2 className="text-2xl font-bold">{name}</h2>
          <p className="text-slate-600 uppercase tracking-wide">
            {country?.toUpperCase()}
          </p>
        </div>

        {/* Middle — Bio */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold">About {name}</h3>
          <p className="text-slate-700">{bio}</p>
        </div>

        {/* Right — Rates */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold">Rates</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Low Rates */}
            <div>
              <h4 className="font-semibold text-slate-700 mb-2">Low Rate</h4>
              <ul className="space-y-1">
                {rates?.low?.map((item) => (
                  <li
                    key={item.type}
                    className="flex justify-between border-b border-slate-100 pb-1"
                  >
                    <span>{item.desc}</span>
                    <span>{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* High Rates */}
            <div>
              <h4 className="font-semibold text-slate-700 mb-2">High Rate</h4>
              <ul className="space-y-1">
                {rates?.high?.map((item) => (
                  <li
                    key={item.type}
                    className="flex justify-between border-b border-slate-100 pb-1"
                  >
                    <span>{item.desc}</span>
                    <span>{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Grid.Grid3>
    </Page>
  );
};

export default TeacherPage
