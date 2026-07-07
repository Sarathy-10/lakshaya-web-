import {brainwave} from "../assets";
import {navigation} from "../constants";
const header = () => {
  return (
    <div className="relative flex items-center justify-between w-full px-4 py-2 bg-transparent">
      <div className="absolute flex items-center space-x-2 z-20">
        <img src={brainwave} alt="Logo" className="w-8 h-8" />
      </div>
      <nav className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center">
        <div className="text-white hover:text-gray-300 cursor-pointer">
            {navigation.map((item: any) => (
              <a key={item.id} href={item.url} className={`block relative font-semibold text-2xl uppercase text-neutral-100 transition.colors hover:text-neutral-950

               `}>
                {item.title}
              </a>
            ))}
          </div>
      </nav>
    </div>
  )
};

export default header()
