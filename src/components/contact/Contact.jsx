import {
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import Address from "./Address";
import Form from "./Form";
import SocialMedia from "../common/socialMedia/SocialMedia";

const addressData = [
  {
    icon: faLocationDot,
    title: "Address",
    description:
      "Express way, 1, Bethel close, Transformer, Idi-Ori, Lagos - Ojoo Expy, off Oyo, Ibadan 200132",
  },
  {
    icon: faEnvelope,
    title: "My Email",
    description: "mymail@mail.com",
  },
  {
    icon: faPhone,
    title: "Call Me Now",
    description: " 0901 395 0039",
  },
];

const Contact = () => {
  return (
    <div className="relative -bottom-15 z-10 -mt-15 px-2">
      <div
        className="content rounded-2xl bg-white p-4 shadow-[0px_0px_90px_9px_rgba(0,_0,_0,_0.1)] md:p-10 lg:p-22"
        id="contact"
      >
        <div className="flex flex-col-reverse justify-between lg:flex-row lg:gap-5 xl:gap-25.75">
          <div>
            <div>
              <p className="text-[35px] font-semibold text-nowrap text-[#132238] max-lg:hidden">
                Let's Bring Your Vision to Life
              </p>
              <p className="xs:text-[14px] text-soft-dark pt-4 text-[12px] font-normal max-lg:text-center sm:text-lg md:text-lg">
                Ready to elevate your brand? Tell us about your project, and
                let's create something amazing together.
              </p>
            </div>
            <div className="my-8.75 items-center justify-between sm:max-lg:flex">
              {addressData.map((item, index) => (
                <Address item={item} key={index} />
              ))}
            </div>
            <div className="w-full max-lg:text-center max-md:mb-4">
              <SocialMedia />
            </div>
          </div>
          <div className="w-full overflow-y-scroll py-6.5">
            <p className="xs:text-2xl mb-2 text-center text-xl font-semibold text-[#132238] sm:text-2xl md:text-[38px] lg:hidden">
              Let's Bring Your Vision to Life
            </p>
            <Form />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
