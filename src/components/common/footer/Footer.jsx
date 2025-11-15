import logo from "../../../assets/logo.png";

/* Footer nabLinks */
const navItems = [
  { id: 1, name: "Home", url: "Home" },
  { id: 2, name: "About", url: "About" },
  { id: 3, name: "Process", url: "Process" },
  { id: 4, name: "Portfolio", url: "Portfolio" },
  { id: 5, name: "Blog", url: "Blog" },
  { id: 6, name: "Services", url: "Services" },
  { id: 7, name: "Contact", url: "Contact" },
];
const copyrightYear = new Date().getFullYear();

const Footer = () => {
  return (
    <div className="content pt-25 max-2xl:px-3 md:pt-40">
      <div className="mx-0 flex h-full w-full items-center justify-between text-neutral-200 max-md:flex-col">
        <a href="#" className="flex items-center border-0">
          <img src={logo} className="h-8 rounded-2xl sm:h-14" alt="logo" />
          <p className="my-auto ms-[12px] text-3xl font-semibold sm:text-[32px]">
            Meeday Hub
          </p>
        </a>
        <div className="mx-7 text-center max-md:my-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              className="group relative mx-2 inline-block w-fit text-[12px] sm:text-[16px]"
              href={`#${item.url.toLowerCase()}`}
            >
              {item.name}
              <span className="absolute bottom-0 left-0 h-0.5 w-full scale-x-0 bg-white duration-300 group-hover:scale-x-100"></span>
            </a>
          ))}
        </div>
        <p className="text-[12px] sm:text-[16px]">
          Copyright &copy; {copyrightYear} Meeday Hub.
        </p>
      </div>
      <p className="max-xs:text-[12px] w-full py-10 text-center text-white max-md:text-[14px]">
        Developed with ❤️ by
        <a
          href="https://wa.me/7076268768"
          className="mx-2 font-bold underline"
          target="_blank"
        >
          AbdulAfeez
        </a>
      </p>
    </div>
  );
};

export default Footer;
