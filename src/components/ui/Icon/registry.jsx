import {
  ShoppingCart,
  Mail,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  Dot,
  CircleDot,
  CalendarCheck,
  Sliders,
  Globe,
  Rocket,
  Sparkle, // Best fit for FaGrav
  CheckCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

export const IconRegistry = {
  sparkle: Sparkle,
  globe: Globe,
  calendar: CalendarCheck,
  sliders: Sliders,
  cart: ShoppingCart,
  mail: Mail,
  signin: UserCircle,
  previous: ChevronLeft,
  next: ChevronRight,
  dot: Dot,
  dotcircle: CircleDot,
  rocket: Rocket,
  current: Sparkle, // No Grav in Lucide; Sparkle gives a youthful feel
  check: CheckCircle,
  show: Eye,
  hide: EyeOff,
  facebook: FaFacebook,
  instagram: FaInstagram,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
};
