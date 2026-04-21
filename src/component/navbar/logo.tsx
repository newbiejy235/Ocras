import orca from "../../assets/orca2-removebg.png";
function Logo() {
  return (
    <div className="flex items-center">
      <img className="bg-cover w-30 h-30 " src={orca} alt="" />
      <a href="#"><h2 className="font-pixel text-3xl text-slate-800 hover:translate-y-0.5 hover:text-slate-800/85 ">Ocras</h2></a>
    </div>
  );
}

export default Logo;
