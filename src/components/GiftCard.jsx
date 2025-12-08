import React from "react";
import { useState, useEffect} from "react";

function GiftCard({ logo, title, code, description, bgColor }) {

  const [openModal, setOpenModal] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

    useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto"; // component unmount güvenliği
    };
  }, [openModal]);

  return (
    <>
      <div className="w-[343px] h-[158px] rounded-[20px] pt-4 px-[10px] flex flex-col gap-1" style={{ backgroundColor: bgColor }}>
        
        <div className="flex gap-3 h-[68px]">
          <div className="w-[56px] h-[56px] rounded-full bg-white flex items-center justify-center">
              <img src={logo} className="object-contain" />
          </div>


          <div className="flex flex-col mt-1">
            <h2 className="font-Greycliff text-[18px] font-bold text-[#332F33]">{title}</h2>
            <button
                className="font-Greycliff text-[14px] text-[#332F33] font-medium text-left"
                onClick={() => setOpenModal(true)}
              >
                Kampanya Koşulları
              </button>
          </div>
        </div>

        <div className="w-full rounded-[20px] h-[60px] flex items-center justify-between px-[10px] bg-[#FFFFFF]/40">
          <div>
              <span className="font-Greycliff text-[14px] font-regular text-[#332F33]">Kod: </span>
              <span className="font-Greycliff text-[14px] text-[#332F33] font-bold">{code}</span>
          </div>
        
          <button
            onClick={handleCopy}
            className="font-Greycliff text-[12px] h-[36px] w-[76px] font-bold text-black bg-white rounded-[20px] px-[16px] py-[6px]"
          >
            Kopyala
          </button>
        </div>
      </div>

        {openModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center z-50">
            <div className="bg-white w-[343px] h-[536px] mt-[44px] rounded-[40px] px-4 pt-[20px] pb-4 shadow-lg relative flex flex-col gap-[10px]">
              <h1 className="font-Greycliff text-[20px] font-bold text-center">Kampanya Koşulları</h1>
              <p className="font-Greycliff text-[14px] text-gray-700 whitespace-pre-line">
                {description}
              </p>

              <button
                onClick={() => setOpenModal(false)}
                className="font-Greycliff mt-[10px] w-full bg-[#FFDB0D] h-[56px] text-black font-bold p-2 rounded-[28px]"
              >
                Tamam
              </button>
            </div>
          </div>
        )}
    </>
  );
}

export default GiftCard;
