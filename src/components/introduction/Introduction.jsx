import person from "../../assets/images/person.jpg";
import "./introduction.css";
import InformationSummary from "./InformationSummary";

// Information summary data
const informationSummaryData = [
  {
    id: 1,
    title: "Experience",
    description: "7 YRS.",
  },
  {
    id: 2,
    title: "Projects Completed",
    description: "250+",
  },
  {
    id: 3,
    title: "Happy Clients",
    description: "58",
  },
];

const Introduction = () => {
  return (
    <div
      className="max-xxl:px-4 flex p-2 pt-10 max-xl:gap-2 max-lg:flex-col-reverse sm:justify-between lg:mb-27.5 lg:pt-31.5"
      id="introduction"
    >
      <div className="flex w-full flex-col justify-between max-lg:text-center">
        <div className="me-31.5 w-full pt-13 transition-all duration-500 lg:w-auto">
          <p className="xxs:text-4xl w-full text-3xl font-semibold sm:max-xl:text-5xl xl:text-6xl">
            Hello, I’m
            <span className="inline-block w-full shrink-0 text-nowrap">
              Olumide Ladele
            </span>
          </p>
          <p className="xxs:text-lg my-6 text-xs lg:text-[18px]">
            I'm a Freelance{" "}
            <span className="bg-highlight">Graphics Designer</span> who helps
            brands create attention-grabbing designs and compelling content that
            truly connects with their target audience. My goal is to drive real
            business growth, helping clients 5x to 7x their sales through
            strategic visual storytelling and powerful brand identity."
          </p>
          <p className="text-center lg:text-start">
            <a
              className="btn-primary btn btn-xs xxs:btn-lg text-white"
              href="mailto:example@gmail.com"
            >
              Say Hello!
            </a>
          </p>
        </div>
        <div className="relative mx-auto lg:mx-0">
          <div className="max-xxs:grid-flow-col mt-10 grid w-fit grid-cols-3 gap-1">
            {informationSummaryData.map((item) => (
              <InformationSummary key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <div
        className={`relative aspect-[536/636] h-full w-full max-w-134 max-lg:mx-auto`}
      >
        <img
          className={`absolute bottom-0 h-full w-full rounded-3xl bg-white object-cover shadow-2xl shadow-gray-200`}
          src={person}
          alt="person"
        />
      </div>
    </div>
  );
};

export default Introduction;
