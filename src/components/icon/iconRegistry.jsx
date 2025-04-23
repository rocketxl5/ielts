// Importing icons from react-icons
import { FiShoppingCart } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';
import { FaFacebook, FaYoutube, FaSquareInstagram, FaLinkedin } from 'react-icons/fa6';
import { MdOutlineEmail, MdRocketLaunch } from 'react-icons/md';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';
import { GoDotFill } from 'react-icons/go';

// Centralized icons object
export const icons = {
  cart: <FiShoppingCart />,
  mail: <MdOutlineEmail />,
  signin: <FaUserCircle />,
  facebook: <FaFacebook />,
  instagram: <FaSquareInstagram />,
  youtube: <FaYoutube />,
  linkedin: <FaLinkedin />,
  previous: <TfiAngleLeft />,
  next: <TfiAngleRight />,
  indicator: <GoDotFill />,
  rocket: <MdRocketLaunch />,
};
