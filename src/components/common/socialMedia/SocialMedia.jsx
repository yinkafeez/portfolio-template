import {
  faTiktok,
  faPinterestP,
  faFacebookF,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const socialIcons = [
  {
    icon: faFacebookF,
    link: "https://web.facebook.com/meedayhub/?_rdc=1&_rdr#",
  },
  { icon: faPinterestP, link: "https://www.pinterest.com/meedayhub/" },
  { icon: faInstagram, link: "https://www.instagram.com/meedayhub/" },
  { icon: faLinkedin, link: "#!" },
  { icon: faTiktok, link: "https://www.tiktok.com/tag/meedayhub?lang=en" },
];

const SocialMedia = () => {
  return socialIcons.map((item, index) => (
    <a
      href={item.link}
      className={`text-picto-primary hover:bg-picto-primary xs:p-2.5 xs:pt-3.75 rounded-md p-2 pt-3 hover:text-white sm:p-3 sm:pt-4 md:p-3.75 md:pt-5`}
      key={index}
    >
      <FontAwesomeIcon
        icon={item.icon}
        className={`aspect-square w-4.5 text-xl`}
      />
    </a>
  ));
};

export default SocialMedia;
