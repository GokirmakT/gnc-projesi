import React from "react";
import GiftCard from "../components/GiftCard";

function CodePage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-white mt-[40px] px-4">

      {/* ICON */}
      <img 
        src="/circle_icon2.png" 
        alt="icon" 
        className="w-[100px] h-[100px] mb-[20px]"
      />

      {/* BAŞLIK */}
      <h1 className=" font-Greycliff text-[20px] font-bold text-[#332F33] text-center">
        Hediyelerin Hazır!
      </h1>

      {/* AÇIKLAMA */}
      <p className=" font-Greycliff text-[14px] text-[#332F33] text-center w-[343px] mt-[10px]">
        GNÇ pakete özel 3 hediyen aşağıda. Kodları kopyalayıp ilgili markalarda kullanabilirsin.
      </p>

      {/* KARTLAR (şimdilik boş bölüm) */}
      <div className="w-full mt-6 flex flex-col items-center">
        {/* Buraya birazdan kartları ekleyeceğiz */}
      </div>

      {/* KARTLAR */}
      <div className="w-full flex flex-col items-center mb-[16px] gap-4">

        <GiftCard
            logo="/cinema_production.png"
            title="Ücretsiz Sinema Bileti"
            code="ABC123SINEMA"
            description={`Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book. It usually begins with:

                “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”

                The purpose of lorem ipsum is to create a natural looking block of text (sentence, paragraph, page, etc.) that doesn't distract from the layout. A practice not without controversy, laying out pages with meaningless filler text can be very useful when the focus is meant to be on design, not content.`}
           bgColor="#FDCFFA" 
        />

        <GiftCard
            logo="/kahve_dunyasi.png"
            title="Hediye Kahve"
            code="KAHVE38GNC"
            description={`Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book. It usually begins with:

                “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”

                The purpose of lorem ipsum is to create a natural looking block of text (sentence, paragraph, page, etc.) that doesn't distract from the layout. A practice not without controversy, laying out pages with meaningless filler text can be very useful when the focus is meant to be on design, not content.`}
            bgColor="#C1E59F"
        />

        <GiftCard
            logo="/migros-yemek.png"
            title="150 TL Yemek Çeki"
            code="YEMEK150GNC"
            description={`Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs. The passage is attributed to an unknown typesetter in the 15th century who is thought to have scrambled parts of Cicero's De Finibus Bonorum et Malorum for use in a type specimen book. It usually begins with:

                “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”

                The purpose of lorem ipsum is to create a natural looking block of text (sentence, paragraph, page, etc.) that doesn't distract from the layout. A practice not without controversy, laying out pages with meaningless filler text can be very useful when the focus is meant to be on design, not content.`}
            bgColor="#FEE17C"            
        />

      </div>

    </div>
  );
}

export default CodePage;
