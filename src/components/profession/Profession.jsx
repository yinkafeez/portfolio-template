import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Graphic Design & Branding",
    description:
      "We craft memorable brand identities through professional logo design, marketing materials (flyers, banners, posters), and full branding kits that make your business stand out and be remembered.",
  },
  {
    id: 2,
    title: "Custom Branded Products",
    description:
      "We bring your brand into the physical world with high-quality custom products including branded t-shirts, mugs, jotters, paper bags, and corporate gifts for events and promotions.",
  },
  {
    id: 3,
    title: "Event Branding & Marketing",
    description:
      "We create complete visual identities for your special moments—from weddings and birthdays to corporate conferences—including invitations, decor concepts, and all event collateral.",
  },
  {
    id: 4,
    title: "Social Media & Digital Presence",
    description:
      "We manage and elevate your online presence with engaging social media content, sponsored ads campaigns, and digital marketing strategies designed to increase your visibility and engagement.",
  },
];

const Profession = () => {
  return (
    <div
      className="content max-xxl:px-4 xxl:px-2 grid py-10 md:grid-cols-2 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="my-auto flex h-fit flex-col justify-between max-md:text-center md:pe-8 lg:pe-35.75">
        <p className="section-title max-md:text-center">Our Services</p>
        <div className="mt-6 text-[14px]">
          <p className="mb-4 text-xs font-normal text-gray-400 sm:text-lg">
            We specialize in transforming your brand vision into powerful visual
            identities and strategic designs that connect with your audience and
            drive business growth.
          </p>
          <p className="text-xs font-normal text-gray-400 sm:text-lg">
            Our approach combines creative excellence with strategic thinking to
            deliver solutions that are both visually stunning and commercially
            effective.
          </p>
        </div>
        <a
          href="#!"
          className="btn btn-primary mt-5 w-fit text-[12px] font-semibold text-white max-md:mx-auto max-md:mb-5 sm:text-[16px] md:mt-12.5 md:px-6 md:py-3"
        >
          Say Hello!
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
