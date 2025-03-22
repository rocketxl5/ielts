// Importing icons from react-icons
import { FiShoppingCart } from 'react-icons/fi';
import { FaInstagram, FaUserCircle, FaFacebook, FaYoutube, FaSquareInstagram, FaLinkedin } from 'react-icons/fa';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';
import { GoDotFill } from 'react-icons/go';

// Centralized icons object
export const icons = {
  cart: <FiShoppingCart />,
  signin: <FaUserCircle />,
  social: {
    facebook: <FaFacebook />,
    instagram: <FaSquareInstagram />,
    youtube: <FaYoutube />,
    linkedin: <FaLinkedin />,
  },
  arrows: {
    left: <TfiAngleLeft />,
    right: <TfiAngleRight />,
  },
  indicator: <GoDotFill />,
};
