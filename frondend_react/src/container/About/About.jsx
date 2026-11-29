import React, { useEffect, useState } from "react";
import "./About.scss";
import { motion } from "framer-motion";
import { urlFor, client } from "../../client";
import { AppWrap, MotionWrap } from "../../wrapper";

const descriptionBlocks = (description = "") => {
  const normalized = description.replace(/\r\n/g, "\n").trim();
  const hasBreaks =
    normalized.includes("\n") || (normalized.match(/\s-\s/g) || []).length > 0;

  if (!hasBreaks) return null;

  return normalized
    .replace(/\s+-\s+/g, "\n")
    .split("\n")
    .map((line) => line.replace(/^[-•]\s*/, "").trim())
    .filter(Boolean);
};

const About = () => {
  const [abouts, setAbouts] = useState([]);

  useEffect(() => {
    const query = `*[_type=="abouts"]`;
    client.fetch(query).then((data) => setAbouts(data));
  }, []);
  return (
    <>
      <h2 className="head-text">
        I know that <span>Good Devopment</span>
        <br />
        Means <span>good business</span>
      </h2>
      <div className="app__profiles">
        {abouts.map((about, index) => {
          const lines = descriptionBlocks(about.description);

          return (
            <motion.div
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, type: "tween" }}
              className="app__profile-item"
              key={about.title + index}
            >
              <img src={urlFor(about.imgUrl)} alt={about.title} />
              <div className="app__profile-content">
                <h2 className="bold-text">{about.title}</h2>
                {about.company && (
                  <p className="app__profile-company">{about.company}</p>
                )}
                {lines ? (
                  <ul className="app__profile-desc">
                    {lines.map((line, lineIndex) => (
                      <li key={`${index}-${lineIndex}`}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="app__profile-desc">{about.description}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
};

export default AppWrap(
  MotionWrap(About, "app__about"),
  "about",
  "app__whitebg"
);
