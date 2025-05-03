// iconRegistry.js
import { FiShoppingCart } from 'react-icons/fi';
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

import { ExpandIcon } from './expandIcon/ExpandIcon';
import { HamburgerIcon } from './hamburgerIcon/HamburgerIcon';

export const icons = {
  cart: { icon: FiShoppingCart, isReactIcon: true },
  mail: { icon: MdOutlineEmail, isReactIcon: true },
  signin: { icon: FaUserCircle, isReactIcon: true },
  facebook: { icon: FaFacebook, isReactIcon: true },
  instagram: { icon: FaSquareInstagram, isReactIcon: true },
  youtube: { icon: FaYoutube, isReactIcon: true },
  linkedin: { icon: FaLinkedin, isReactIcon: true },
  previous: { icon: TfiAngleLeft, isReactIcon: true },
  next: { icon: TfiAngleRight, isReactIcon: true },
  indicator: { icon: GoDotFill, isReactIcon: true },
  rocket: { icon: MdRocketLaunch, isReactIcon: true },
  current: { icon: FaGrav, isReactIcon: true },
  check: { icon: FaCircleCheck, isReactIcon: true },

  // Custom icon
  expand: { icon: ExpandIcon, isReactIcon: false },
  hamburger: { icon: HamburgerIcon, isReactIcon: false },
};
