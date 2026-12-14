import React from "react";
import Heading from "./Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import Customer1 from "../assets/customer1.jpg";
import Customer2 from "../assets/customer2.jpg";
import Customer3 from "../assets/customer3.jpg";
import Customer4 from "../assets/customer4.jpg";
import Customer5 from "../assets/customer5.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  return (
    <section>
      <div className="max-w-[1400px] px-10 mx-auto">
        <Heading highlight="Customer" content="Saying" />
        <div className="flex justify-end py-5 gap-x-3">
          <button className=" custom-prev text-2xl rounded-lg w-11 h-11 flex justify-center items-center bg-zinc-100">
            <IoIosArrowBack />
          </button>
          <button className=" custom-next text-2xl rounded-lg w-11 h-11 bg-zinc-100 flex justify-center items-center">
            <IoIosArrowForward />
          </button>
        </div>
        <Swiper navigation={{
          nextEl:".custom-next",
          prevEl: ".custom-prev"

        }

        } 
        modules={[Navigation]} className="mySwiper">
         {review.map(item=>{
          return(
             <SwiperSlide className="bg-zinc-100 rounded-xl p-8 "  key={item.id}>
          <div className="flex gap-5 items-center">
            <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
              <img  className="w-full h-full aspect-auto" src={item.image}/>
            </div>
            <div>
              <h5 className="text-xl font-bold">{item.name}</h5>
              <p className="text-zinc-600">{item.profession}</p>
              <span className="flex text-yellow-400 text-xl gap-1">{Array.from({length:item.rating},()=>(
                <FaStar/>
         ))}</span>
            </div>
          </div>
          <div className="mt-10">
            <p className="text-zinc-600">
             {item.para}
            </p>
          </div>
        </SwiperSlide> 
          )
         })}
       
        </Swiper>
        {/* <div className="bg-zinc-100 rounded-xl p-8">
          <div className="flex gap-5 items-center">
            <div className="w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4"></div>
            <div>
              <h5 className="text-xl font-bold">Name</h5>
              <p className="text-zinc-600">Profession</p>
              <span>stars</span>
            </div>
          </div>
          <div className="mt-10">
            <p className="text-zinc-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
              commodi ipsum neque odit quaerat maiores vel eius. Quis, maiores
              officiis provident nostrum recusandae eveniet atque. Cumque,
              voluptatum! Atque, delectus vero.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Testimonial;

const review = [
  {
    id: 1,
    name: "Emily Johnson",
    profession: "Food Blogger",
    rating: 3,
    para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly website and the wide variety of products available every week",
    image: Customer1,
  },
  {
    id: 2,
    name: "Alya Zahra",
    profession: "Model",
    rating: 4,
    para: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries, always fresh, affordable, and delivered right to my doorstep when I need them most.",
    image: Customer2,
  },
  {
    id: 3,
    name: "Carlos Mendes",
    profession: "Fitness Coach",
    rating: 3,
    para: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: Customer3,
  },
  {
    id: 4,
    name: "Natcha Phongchai",
    profession: "Nutritionist",
    rating: 5,
    para: "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch",
    image: Customer4,
  },
  {
    id: 5,
    name: "Sarah Thompson",
    profession: "Working Professional",
    rating: 4,
    para: "FreshBasket has made grocery shopping incredibly convenient for my busy schedule. The quality of the products is consistently excellent, and I can always count on timely deliveries and great customer service",
    image: Customer5,
  },
];
