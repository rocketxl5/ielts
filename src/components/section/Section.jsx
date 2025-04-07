import { Link, useNavigate } from 'react-router-dom';
import { Title } from '../Title';
import { ReactIconBtn } from '../button/reactIconBtn/ReactIconBtn';

export const Section = ({ section }) => {
    const { title, type, text = '', links, icons } = section;
    const navigate = useNavigate();
    const value = {
        color: '#F1F5F9',
        size: '2rem',
      };
    return (
        <section>
        <Title title={title} variant='section' />
        {type === 'navigation' ? (
          <ul className="pl-2">
            {links.map((link, i) => {            
              return (
                <li key={i}>
                  <Link
                    className="inline-block py-1 w-full text-base"
                    to={{
                      pathname: link.url,
                    }}
                  >
                    {link.text}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : type === 'social' ? (
          <ul className="flex gap-8 pl-2 mb-4">
            {icons.map((icon, i) => {
                const {type, url} = icon;
              return (
                <li key={i} className="inline-block">
                    <ReactIconBtn 
                           icon={{ type: type, value: value, variant: 'headerIconBtn' }}
                           handleClick={() => navigate(url)}
                    />
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="px-2">
            <p className="mb-4">{text}</p>
            <form>
              <div className="form-element">
                <label className="block mb-2" htmlFor="email">
                  Email
                </label>
  
                <input
                  className="inline-block p-2 mr-4 rounded-sm w-2/3 text-stone-50"
                  type="email"
                  name="email"
                  id="email"
                />
                <button className="border rounded-sm px-4 py-2 " type="submit">
                  Submit
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    );
}