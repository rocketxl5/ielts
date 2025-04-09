import { useNavigate } from 'react-router-dom';
export const Card = ({ card }) => {
    const {header, body, footer} = card;
    const navigate = useNavigate();
    return (
        <div>
        <header className={`${header.style}`}>
        <div className="w-full">
          <img
            className={`${header.image.style}`}
            src={header.image.src}
            alt={header.image.alt}
            onClick={() => navigate(header.link)}
          />
        </div>
      </header>
      <div className={`${body.style} p-4`}>
        <ul className={`${body.iconsStyle} border rounded-sm border-b-0`}>
          {body.icons.map((item, i) => (
            <li key={i} className="list__item flex items-center w-full py-1">
              <span className="px-2">
                <Icon type={item} />
              </span>
              <span
                className={`${
                  item === 'price' ? 'text-[17px] font-bold' : 'text-[15px] font-semibold'
                } ml-4 `}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <footer className={`${footer.style} px-4 mb-4 flex flex-col gap-2`}>
        {/* {footer.buttons.trial && (
          <Button
            layout="link"
            name="link"
            value="Start Free Trial"
            handleClick={() => navigate(footer.buttons.trial.url)}
          />
        )}
        <Button
          layout="cart"
          name="cart"
          value="Add to Cart"
          handleClick={() => setUpdateCart(footer.buttons.cart.product)}
        /> */}
      </footer>
      </div>
    );
  };