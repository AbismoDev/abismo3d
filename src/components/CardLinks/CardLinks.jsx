import ButtonLinks from "../ButtonLinks/ButtonLinks";
import { Links } from "../../data/dados";

import Style from "./CardLinks.module.css";

const CardLinks = () => {
  return (
    <nav className={Style.container_buttonLinks}>
      {/* Aqui vamos colocar os botoes */}
      <ul className={Style.lista_links}>
        {Links.map((link) => (
          <li key={link.id}>
            <ButtonLinks
              text={link.text}
              url={link.url}
              icon={link.icon}
              classStyle={link.classStyle}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CardLinks;
