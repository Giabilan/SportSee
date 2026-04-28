import Button from "../button/button";
import yoga from "../../assets/yoga.png";
import musculation from "../../assets/musculation.png";
import natation from "../../assets/natation.png";
import velo from "../../assets/velo.png";

function Sidebar() {
  return (
    <section className="flex w-[117px] shrink-0 flex-col items-center bg-layout-dark shadow-header">
      <div className="flex flex-1 flex-col justify-center gap-5">
        <Button imageBtn={yoga} label="Ouvrir l'activité yoga" />
        <Button imageBtn={natation} label="Ouvrir l'activité natation" />
        <Button imageBtn={velo} label="Ouvrir l'activité vélo" />
        <Button
          imageBtn={musculation}
          label="Ouvrir l'activité musculation"
        />
      </div>
      <div className="flex h-[150px] w-full items-center justify-center pb-5">
        <p className="-rotate-90 whitespace-nowrap text-center text-xs font-medium text-white">
          Copyright, SportSee 2020
        </p>
      </div>
    </section>
  );
}

export default Sidebar;
