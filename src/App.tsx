import icon from "./assets/image/icon-music.svg";
import mobile from "./assets/image/illustration-hero.svg";

import "./App.css";

function App() {
  return (
    <>
      <div className="bg-[#e0e8ffff] h-screen w-screen flex flex-col items-center justify-center">
        <div className="flex flex-col  bg-[#f5f7ffff] w-80   mx-auto rounded-2xl  ">
          <img src={mobile} alt="" className=" rounded-t-2xl" />
          <div className="text-center">
            <div className="font-bold text-2xl my-7 font-primary">Order Summary</div>
            <div className="text-[16px] px-7 mb-7">
              You can now listen to millions of songs, audiobookds, and podcasts
              on any device anywhere you like!
            </div>
            <div className="flex flex-row items-center justify-center gap-10 w-[300px] mb-5 ml-1">
            <div className="flex flex-row  justify-center items-center gap-3">
              <img src={icon} alt="" className=" " />

              <div className="">
                <div className="font-bold font-primary">Annual Plan</div>
                <div className="font-semibold text-gray-500 font-primary">$59.99/year</div>
              </div>
              
            </div>
            <div className=" underline font-semibold text-[#3829e0ff] text-sm font-primary">Change</div>
            </div>
            <div className="flex flex-col justify-center items-center ">
              <button className="w-[280px] h-14 bg-[#3829e0ff] text-white font-bold rounded-xl my-5 shadow-xl font-primary">
                Proceed to Payment
              </button>
              <button className="mb-7 font-bold text-gray-500 font-primary">
                Cancel Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
