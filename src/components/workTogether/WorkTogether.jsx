import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const WorkTogether = () => {
  return (
    <div className="mx-auto max-w-169 px-2 py-25">
      <div className="text-center">
        <p className="pb-8 text-2xl text-white sm:text-3xl md:text-5xl md:font-semibold">
          Ready to Transform Your Brand's Visual Story?
        </p>
        <p className="pb-8 text-center text-xs font-normal text-[#A5ACB5] sm:text-lg">
          Let's collaborate to create designs that not only look stunning but
          also connect with your audience and drive real growth.
        </p>
        <a
          href="#!"
          className="btn btn-primary px-4 py-3 text-[12px] md:px-6.5 md:py-6 md:text-[16px]"
        >
          Let's work Together
          <FontAwesomeIcon
            icon={faArrowRight}
            size="l"
            style={{ color: "#FFFFFF" }}
            className="ms-3"
          />
        </a>
      </div>
    </div>
  );
};

export default WorkTogether;
