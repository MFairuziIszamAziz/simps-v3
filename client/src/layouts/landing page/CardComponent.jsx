import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function CardComponent(props) {
  return (
    <>
      <li className="cards__item">
        <Link className="cards__item__link" to={props.path}>
          <figure className="cards__item__pic-wrap" data-category={props.label}>
            <img className="cards__item__img" alt="Gambar Bebas" src={props.src} />
          </figure>
          <div className="cards__item__info">
            <h5 className="cards__item__text">{props.text}</h5>
          </div>
        </Link>
      </li>
    </>
  );
}

CardComponent.propTypes = {
  path: PropTypes.string.isRequired, // Properti path harus berupa string dan wajib ada
  label: PropTypes.string.isRequired, // Properti label harus berupa string dan wajib ada
  src: PropTypes.string.isRequired, // Properti src harus berupa string dan wajib ada
  text: PropTypes.string.isRequired, // Properti text harus berupa string dan wajib ada
};

export default CardComponent;
