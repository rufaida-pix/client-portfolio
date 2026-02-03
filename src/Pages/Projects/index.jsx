// import React, { useState } from "react";
// import "./projects.css";

// import project1 from "../../assets/p1.jpeg";
// import project2 from "../../assets/p2.jpeg";
// import project3 from "../../assets/p3.jpeg";
// import project4 from "../../assets/p4.jpeg";
// import project5 from "../../assets/p5.jpeg";
// import project6 from "../../assets/p6.jpeg";
// import project7 from "../../assets/p7.jpeg";
// import project8 from "../../assets/p8.jpeg";
// import project9 from "../../assets/p9.jpeg";
// import project10 from "../../assets/p10.jpeg";
// import project11 from "../../assets/p11.jpeg";
// import project12 from "../../assets/p12.jpeg";
// import project13 from "../../assets/p13.jpeg";
// import project14 from "../../assets/p14.jpeg";
// import project15 from "../../assets/p15.jpeg";
// import project16 from "../../assets/p16.jpeg";
// import project17 from "../../assets/p17.jpeg";
// import project18 from "../../assets/p18.jpeg";

// const projectsData = [
//   { img: project1, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project2, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project3, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project4, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project5, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project6, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project7, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project8, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project9, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project10, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project11, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project12, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project13, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project14, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project15, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project16, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project17, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
//   { img: project18, title: "⭐⭐⭐⭐⭐ Client Testimonial" },
// ];

// const Projects = () => {
//   const [current, setCurrent] = useState(0);
//   const [popupImg, setPopupImg] = useState("");

//   const nextSlide = () => {
//     setCurrent(current === projectsData.length - 1 ? 0 : current + 1);
//   };

//   const prevSlide = () => {
//     setCurrent(current === 0 ? projectsData.length - 1 : current - 1);
//   };

//   return (
//     <>
//       <div className="container py-5">
//         <h2 className="sect-tit ">TESTIMONIALS</h2>
// <hr className="hri"/>
//         <div className="testimonial-slider">
//           {/* LEFT ARROW */}
//           <button className="nav-arrow left" onClick={prevSlide}>
//             ❮
//           </button>

//           {/* CARD */}
//           <div className="testimonial-card">
//             <img
//               src={projectsData[current].img}
//               alt="testimonial"
//               onClick={() =>
//                 setPopupImg(projectsData[current].img)
//               }
//             />
//             <h6>{projectsData[current].title}</h6>
//           </div>

//           {/* RIGHT ARROW */}
//           <button className="nav-arrow right" onClick={nextSlide}>
//             ❯
//           </button>
//         </div>
//       </div>

//       {/* IMAGE POPUP */}
//       {popupImg && (
//         <div
//           className="popup-overlay"
//           onClick={() => setPopupImg("")}
//         >
//           <img src={popupImg} alt="Full Testimonial" />
//         </div>
//       )}
//     </>
//   );
// };

// export default Projects;







import React, { useState } from "react";
import "./projects.css";

import project1 from "../../assets/p1.jpeg";
import project2 from "../../assets/p2.jpeg";
import project3 from "../../assets/p3.jpeg";
import project4 from "../../assets/p4.jpeg";
import project5 from "../../assets/p5.jpeg";
import project6 from "../../assets/p6.jpeg";
import project7 from "../../assets/p7.jpeg";
import project8 from "../../assets/p8.jpeg";
import project9 from "../../assets/p9.jpeg";
import project10 from "../../assets/p10.jpeg";
import project11 from "../../assets/p11.jpeg";
import project12 from "../../assets/p12.jpeg";
import project13 from "../../assets/p13.jpeg";
import project14 from "../../assets/p14.jpeg";
import project15 from "../../assets/p15.jpeg";
import project16 from "../../assets/p16.jpeg";
import project17 from "../../assets/p17.jpeg";
import project18 from "../../assets/p18.jpeg";

const projectsData = [
  { img: project1, title: "Speed Optimization Project" },
  { img: project2, title: "Speed Optimization Project " },
  { img: project3, title: "Speed Optimization Project" },
  { img: project4, title: "Speed Optimization Project" },
  { img: project5, title: "Speed Optimization Project" },
  { img: project6, title: "Guest Posting Project" },
  { img: project7, title: "Guest Posting Project" },
  { img: project8, title: "Speed Optimization Project" },
  { img: project9, title: "Speed Optimization Project" },
  { img: project10, title: "Speed Optimization Project" },
  { img: project11, title: "Guest Posting Project" },
  { img: project12, title: "Guest Posting Project" },
  { img: project13, title: "Guest Posting Project" },
  { img: project14, title: "Guest Posting Project" },
  { img: project15, title: "Guest Posting Project" },
  { img: project16, title: "Guest Posting Project" },
  { img: project17, title: "Guest Posting Project" },
  { img: project18, title: "Guest Posting Project" },
];

const Projects = () => {
  const [popupImg, setPopupImg] = useState("");

  const scrollLeft = () => {
    document.getElementById("testimonial-slider").scrollLeft -= 420;
  };

  const scrollRight = () => {
    document.getElementById("testimonial-slider").scrollLeft += 420;
  };

  return (
    <>
      <div className="container py-5">
        <h2 className="sect-tit">Projects</h2>
        <hr className="hri" />

        <div className="slider-wrapper">
          <button className="nav-arrow left" onClick={scrollLeft}>
            ❮
          </button>

          <div className="testimonial-slider" id="testimonial-slider">
            {projectsData.map((item, index) => (
              <div className="testimonial-card" key={index}>
                <img
                  src={item.img}
                  alt="testimonial"
                  onClick={() => setPopupImg(item.img)}
                />
                <h6>{item.title}</h6>
              </div>
            ))}
          </div>

          <button className="nav-arrow right" onClick={scrollRight}>
            ❯
          </button>
        </div>
      </div>

      {popupImg && (
        <div className="popup-overlay" onClick={() => setPopupImg("")}>
          <img src={popupImg} alt="Full Testimonial" />
        </div>
      )}
    </>
  );
};

export default Projects;
