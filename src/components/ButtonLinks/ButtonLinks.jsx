import Style from "./ButtonLinks.module.css";

const ButtonLinks = ({ text, url, icon, classStyle }) => {
  return (
    <a href={url} className={`${classStyle} ${Style.link}`} target="_blank">
      <span>{icon}</span> {text}
    </a>
  );
};

export default ButtonLinks;
