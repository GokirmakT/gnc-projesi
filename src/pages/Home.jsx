import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();    
    const [value, setValue] = useState("");

    return (
        <div className="w-full h-screen flex flex-col items-center px-4 mt-[120px]">

            
            <img
                src="/circle_icon.png"
                alt="Circle Icon"
                className="w-100px w-100px mb-6"
            />

            
            <h2
                className="
                font-Greycliff
                w-[343px]
                h-[24px]
                text-[20px]
                font-bold
                leading-[100%]
                text-center
                text-[#332F33]
                "
            >
                Kampanya Kodunu Gir
            </h2>


            
            <p
                className="
                font-Greycliff
                w-[343px]
                h-[34px]
                text-[14px]
                leading-[100%]
                text-[#332F33]
                mt-[10px]
                justify-center
                text-center
                "
            >
                GNÇ pakete hoş geldin! Sana özel hediyelerini
                görmek için SMS ile gönderilen kodu aşağıya gir
            </p>


            
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Kodunu buraya gir"
                className="
                w-[343px]
                h-[56px]
                rounded-[15px]
                p-4          
                bg-[#F5F7F9]
                mt-[10px]
                placeholder-[#858285]
                "
            />


            
            <button
                onClick={() => value.length === 8 && navigate("/offers")}
                disabled={value.length !== 8}
                className={`
                    w-[343px]
                    h-[56px]
                    rounded-[28px]
                    pl-4 pr-4
                    flex items-center justify-center
                    mt-[30px]
                    font-medium
                    transition
                    ${
                        value.length === 8
                            ? "bg-[#FFDB0D] cursor-pointer"
                            : "bg-[#E5E5E5] cursor-not-allowed"
                    }
                `}
            >
                Devam Et
            </button>


        </div>
    );
}

