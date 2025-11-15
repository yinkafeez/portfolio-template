import person from "../../assets/images/person.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import SocialMedia from "../common/socialMedia/SocialMedia";

const Profile = () => {
  return (
    <div
      className={`xxl:mx-0.5 relative -bottom-20 z-10 mx-4 rounded-2xl bg-white p-4 shadow-white drop-shadow-2xl max-xl:mb-5 sm:p-10 md:p-16 lg:-bottom-28 lg:p-20 xl:p-28`}
      id="profile"
    >
      <div className="flex items-center justify-between gap-6 max-md:flex-col">
        {/* Profile image */}
        <div className="xxl:max-w-106 xxl:max-h-126 h-auto w-auto">
          <div className="h-117 max-w-106 overflow-hidden rounded-xl object-fill">
            <img
              className="bg-soft-white h-[120%] object-cover"
              src={person}
              alt=""
            />
          </div>
          {/* Social media section */}
          <div className="relative bottom-9">
            <div className="flex justify-center">
              <div className="center z-50 max-w-66 rounded-[4px] bg-white px-6 py-3 text-center shadow-2xl shadow-white drop-shadow-2xl">
                <SocialMedia />
              </div>
            </div>
          </div>
        </div>

        <div className="w-[33rem] max-sm:w-full">
          <h2
            className={`xxs:text-3xl mb-8 text-2xl text-[min(24px,38px)] font-semibold max-md:text-center sm:text-4xl lg:text-[38px]`}
          >
            I'm Olumide Ladele, a Professional Graphic Designer and founder of
            Meeday Hub.
          </h2>
          <div
            className={`xs:text-[16px] text-xs font-normal text-gray-600 max-md:text-center lg:text-lg`}
          >
            <p className={``}>
              I lead a team that specializes in creating powerful visual
              services for businesses,stylish brand identities, marketing
              materials, and digital graphics. Our passion is to design visual
              experiences that connect with audiences and drive growth.
            </p>
            <p className="mt-3">
              We design services for customers specializing in creating stylish,
              modern branding and memorable visual materials that increase sales
              and visibility.
            </p>
          </div>
          <div className="mt-8 flex max-md:justify-center">
            <a
              className="btn xxs:btn-lg max-xs:px-2 xxs:py-3 btn-primary xxs:text-[14px] px-6 text-xs sm:text-[16px]"
              href="#!"
            >
              My Projects
            </a>
            <a
              className={`btn xxs:btn-lg max-xs:px-2 xxs:py-3 hover:border-picto-primary hover:text-picto-primary xxs:text-[14px] ms-4 bg-white px-6 text-xs transition-all duration-300 sm:text-[16px]`}
              href="#!"
            >
              <FontAwesomeIcon icon={faDownload} /> Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
