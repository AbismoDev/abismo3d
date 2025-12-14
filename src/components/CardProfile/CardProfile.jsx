import { Perfil } from "../../data/dados.jsx";
import Style from "./CardProfile.module.css";

const CardProfile = () => {
  return (
    <div className={Style.container_cardProfile}>
      {/* Aqui vamos criar o perfil do usuario, no nosso caso, nosso perfil! */}
      <div className={Style.container_photos}>
        <div className={Style.container_photoBanner}>
          <img src={Perfil.photoBanner} alt="Foto de capa da empresa." />
        </div>
        <div className={Style.container_photoProfile}>
          <img src={Perfil.photoProfile} alt="Foto de perfil da empresa." />
        </div>
      </div>
      <div className={Style.texto_header}>
        <h1>{Perfil.name}</h1>
        <p>{Perfil.bio}</p>
      </div>
    </div>
  );
};

export default CardProfile;
