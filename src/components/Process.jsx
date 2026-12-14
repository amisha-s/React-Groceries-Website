import React from "react";
import Heading from "./Heading";
import {
  TbCircleNumber1,
  TbCircleNumber2,
  TbCircleNumber3,
  TbCircleNumber4,
} from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const Process = () => {
  const renderSteps = steps.map((step) => {
    return (
        <div className={`flex-1 ${step.id % 2 === 0 ? "lg:-mt-50" : ""}`} key={step.id}>
        <span className=" flex w-18 h-18 rounded-full justify-center items-center  text-7xl outline-[3px] outline-offset-7 outline-zinc-800 outline-dotted">{step.number}</span>
        <div className="flex mt-10 gap-3">
          <div  className="bg-orange-500 text-white items-center justify-center flex text-3xl w-15 h-15 rounded-full" >{step.icon}</div>
        
        <div>
         <h4 className="text-zinc-800 text-2xl font-bold">{step.title}</h4>
         <p className="text-zinc-600 mt-2">{step.para}</p>
        </div></div>
      </div>
    );
  });
  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 my-20 ">
        <div className="w-fit mb-20">
          <Heading highlight="Our" content="Process" />
        </div>
        <div className="flex mt-20 justify-center items-center pt-20 flex-wrap">
          {renderSteps}
        </div>
      
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1 />,
    title: "Sourcing",
    para: "It is a long established fact that a Render",
    icon: <PiPlant />,
  },
  {
    id: 2,
    number: <TbCircleNumber2 />,
    title: "Manufacturing",
    para: "It is a long established fact that a Render",
    icon: <PiFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3 />,
    title: "Quality Control",
    para: "It is a long established fact that a Render",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleNumber4 />,
    title: "Logistic",
    para: "It is a long established fact that a Render",
    icon: <BsTruck />,
  },
];
