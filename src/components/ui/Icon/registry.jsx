// React icons barrel 
import { FiEye, FiEyeOff, FiShoppingCart } from 'react-icons/fi';
import { FaFacebook, FaYoutube, FaUserCircle } from 'react-icons/fa';
import {
  FaSquareInstagram,
  FaLinkedin,
  FaGrav,
  FaCircleCheck,
} from 'react-icons/fa6';
import { MdOutlineEmail, MdRocketLaunch } from 'react-icons/md';
import { TfiAngleLeft, TfiAngleRight } from 'react-icons/tfi';
import { GoDotFill } from 'react-icons/go';

export const IconRegistry = {
  cart: FiShoppingCart,
  mail: MdOutlineEmail,
  signin: FaUserCircle,
  facebook: FaFacebook,
  instagram: FaSquareInstagram,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  previous: TfiAngleLeft,
  next: TfiAngleRight,
  dot: GoDotFill,
  rocket: MdRocketLaunch,
  current: FaGrav,
  check: FaCircleCheck,
  show: FiEye,
  hide: FiEyeOff,
};
