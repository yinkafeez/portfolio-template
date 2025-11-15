import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Projects = ({ data }) => {
  return (
    <div className="max-w-106 rounded-lg border border-gray-200 shadow-gray-300 outline-[#FFFFFF] transition-all duration-300 hover:shadow-2xl">
      <img
        src={data?.image}
        alt={`${data?.title} image`}
        style={{
          height: "270px",
          width: "100%",
          objectFit: "cover",
          borderTopLeftRadius: "8px",
          borderTopRightRadius: "8px",
          imagePosition: "center",
        }}
      />
      <div className="xs:p-8 p-4">
        <p className="text-xs font-medium text-gray-400">{data?.category}</p>
        <p className="text-md xxs:text-lg mb-3 pt-1 font-semibold text-gray-900">
          {data?.title}
        </p>
        <p
          style={{ lineHeight: "20px", letterSpacing: "0%" }}
          className="xxs:text-[14px] text-xs text-wrap text-gray-600"
        >
          {data?.description}
        </p>
        <a
          href={data?.link}
          className="btn hover:border-picto-primary hover:text-picto-primary xs:text-[16px] xs:hover:gap-4 xs:py-5.75 mt-5 bg-white px-6 text-sm font-semibold transition-all duration-300 hover:gap-3 max-sm:w-full"
        >
          Case Study
          <span className="xs:ms-3 ms-1">
            <FontAwesomeIcon icon={faArrowRight} size="l" className="" />
          </span>
        </a>
        {/* </p> */}
      </div>
    </div>
  );
};

export default Projects;
