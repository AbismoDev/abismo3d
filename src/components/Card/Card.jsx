import CardProfile from "../CardProfile/CardProfile";
import CardLinks from "../CardLinks/CardLinks";

import Style from "./Card.module.css";

const Card = () => {
  return (
    <div className={`${Style.container_card}`}>
      <CardProfile />
      <CardLinks />
    </div>
  );
};

export default Card;
