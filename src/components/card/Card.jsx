import { useNavigate } from 'react-router-dom';
import { Button } from '../button/Button';
// import styles from './Card.module.css'
export const Card = ({ card }) => {
  const { header, body, footer } = card;
  const navigate = useNavigate();

  return (
    // <div className="card flex-none w-[85%] max-w-[20rem] scroll-snap-start shadow-md bg-white rounded-2xl">
    // <div className="card flex-none w-full scroll-snap-start shadow-md bg-white rounded-2xl">
    <div className="flex-none w-full sm:w-1/2 lg:w-1/3 snap-start shadow-md rounded-2xl px-2">
      <header className="">
        <div className="w-full">
          <img
            className="w-full h-auto"
            src={header.image.src}
            alt={header.image.alt}
            onClick={() => navigate(header.link)}
          />
        </div>
      </header>
      <div className={``}>
        <ul className={`border rounded-sm border-b-0`}>
          {body.icons.map((item, i) => (
            <li key={i} className="list__item flex items-center w-full py-1">
              <span className="px-2">
                Icon
                {/* <Icon type={item} /> */}
              </span>
              <span
                className={`${
                  item === 'price'
                    ? 'text-[17px] font-bold'
                    : 'text-[15px] font-semibold'
                } ml-4 `}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <footer className={` px-4 mb-4 flex flex-col gap-2`}>
        {footer.buttons.trial && (
          <Button
            layout="link"
            name="link"
            value="Start Free Trial"
            // handleClick={() => navigate(footer.buttons.trial.url)}
          />
        )}
        <Button
          layout="cart"
          name="cart"
          value="Add to Cart"
          // handleClick={() => setUpdateCart(footer.buttons.cart.product)}
        />
      </footer>
    </div>
  );
};
