import { useState } from "react";
import styles from "./Portfolio.module.css";

import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.jpg";
import card2 from "../../assets/images/portfolio-images/card-2.jpg";
import card3 from "../../assets/images/portfolio-images/card-3.jpg";
import card4 from "../../assets/images/portfolio-images/card-4.jpg";
import card5 from "../../assets/images/portfolio-images/card-5.jpg";
// import card6 from "../../assets/images/portfolio-images/card-6.png";

const projects = [
  {
    id: 1,
    image: card1,
    category: "Logo & Brand Identity",
    title: " FreshBite Restaurant Branding",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "Marketing Materials",
    title: "Tech Summit 2024 Marketing",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "Branded Products",
    title: "Corporate Gift Collection",
    link: "#!",
  },

  {
    id: 245,
    image: card4,
    category: "Event Branding",
    title: "Adeola & Tunde Wedding",
    link: "#!",
  },
  {
    id: 5,
    image: card2,
    category: "Marketing Materials",
    title: "Tech Summit 2024 Marketing",
    link: "#!",
  },
  {
    id: 6,
    image: card5,
    category: "Branded Products",
    title: "Corporate Gift Collection",
    link: "#!",
  },
];

const navItems = [
  { id: 1, title: "All" },
  { id: 2, title: "Logo & Brand Identity" },
  { id: 3, title: "Marketing Materials" },
  { id: 4, title: "Event Branding" },
  { id: 5, title: "Branded Products" },
];

const Portfolio = () => {
  const [selectedTitle, setSelectedTitle] = useState("All");
  const [filteredprojects, setFilteredProject] = useState(projects);

  // handle filter cards
  function filterPortfolio(title) {
    setSelectedTitle(title);

    if (title !== "All") {
      const filtered = projects.filter((project) =>
        project.category === title ? title : null,
      );
      setFilteredProject(filtered);
    } else if (title === "All") setFilteredProject(projects);
  }
  return (
    <div
      className="content max-xxl:p-2 mt-10 mb-10 md:mt-15 md:mb-25 xl:mt-25"
      id="portfolio"
    >
      <div className="mb-5 xl:mb-17.5">
        <div className="mx-auto max-w-144.25 text-center max-sm:px-2">
          <p className="section-title">Portfolio</p>
          <p className="pt-6 text-[18px] font-normal text-gray-400 max-sm:text-[14px]">
            Browse through our work in graphic design, branding, and marketing
            materials
          </p>
        </div>
      </div>
      {/* nav  */}
      <div className={styles.nav}>
        {navItems.map((item) => (
          <p
            key={item.id}
            onClick={() => filterPortfolio(item.title)}
            className={
              selectedTitle === item.title ? styles.active : styles.inActive
            }
          >
            {item.title}
          </p>
        ))}
      </div>

      <div className="mx-auto flex justify-center">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredprojects.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary mt-12.5 px-6 py-3 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
