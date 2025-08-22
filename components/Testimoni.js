import React, { useState } from "react";
import Slider from "react-slick";
import Image from "next/image";

const Testimoni = ({
  listTestimoni = [
    {
      name: "BENDAHARA MPK SMK TELKOM MALANG",
      country: "Periode 2024/2025",
      testimoni:
        "Bertanggung jawab atas pengawasan dana dari seluruh organisasi di SMK TELKOM MALANG dan mengelola penyampaian RAB serta laporan pertanggungjawaban keuangan.",
    },
    {
      name: "TIM JURNALISTIK MEDIA MOKLET SMK TELKOM MALANG ",
      city: "Periode 2023/2024-2024/2025",
      country: "",
      testimoni:
        "Bertanggung jawab atas jurnal kegiatan sekolah dan kelompok kerja yang terkait dengan Multimedia.",
    },
    {
      name: "TIM DESAIN PUSTEL SMK TELKOM MALANG",
      city: "Periode 2023/2024-2025/2026",
      country: "",
      testimoni:
        "Bertanggung jawab untuk membuat dan merancang ide desain untuk setiap program dan peringatan selebaran tertentu",
},
    {
      name: "BENDAHARA BDI SMK TELKOM MALANG",
      city: "Periode 2023/2024-2025/2026",
      country: "",
      testimoni:
        "Menyerahkan RAB dan laporan pertanggungjawaban atas dana yang diberikan sekolah.",
    },
  ],

  listGambar = [
    { image: "/assets/Yupintar.png" },
    { image: "/assets/UIWAR.png" },
    { image: "/assets/pasthree.png" },
      { image: "/assets/Webmusik.png" },
    { image: "/assets/BMCUI.png" },
    { image: "/assets/BMCDRYGUARD.png" },
    { image: "/assets/sertifikat INTUITIVA zalfa jasmine amelia.png" },
    { image: "/assets/sertifikatUKBI.JPG" },
  ],
}) => {
  const settings = {
    dots: true,
    customPaging: function () {
      return (
        <a>
          <span className="mx-2 rounded-full h-3 w-3 block bg-gray-400 hover:bg-orange-500 transition-all"></span>
        </a>
      );
    },
    dotsClass: "slick-dots w-max absolute mt-6",
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 2,
    responsive: [
      {
        breakpoint: 770,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const [sliderRef, setSliderRef] = useState(null);

  return (
    <>
      {/* Bagian 1: 4 Kotak langsung tampil */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-10">
        {listTestimoni.map((item, index) => (
          <div
            key={index}
            className="border-2 border-gray-300 hover:border-orange-500 transition-all rounded-lg p-6 bg-white shadow-md"
          >
            <h3 className="text-lg font-semibold text-orange-600">
              {item.name}
            </h3>
            <p className="text-sm text-gray-600">
              {item.city} {item.country}
            </p>
            <p className="mt-3 text-gray-700">{item.testimoni}</p>
          </div>
        ))}
      </div>

      {/* Bagian 2: Slider berisi gambar */}
      <div className="mt-16">
        <Slider
          {...settings}
          arrows={false}
          ref={setSliderRef}
          className="flex items-stretch justify-items-stretch"
        >
          {listGambar.map((item, index) => (
            <div className="px-3 flex items-stretch" key={index}>
              <div className="rounded-lg overflow-hidden shadow-lg border-2 border-gray-200 hover:border-orange-500 transition-all flex items-center justify-center bg-white h-60">
                <Image
                  src={item.image}
                  alt={`Gambar ${index + 1}`}
                  width={400}
                  height={300}
                  className="object-contain w-full h-full"
                />
              </div>
            </div>
          ))}
        </Slider>

        {/* Tombol Next & Prev */}
        <div className="flex w-full items-center justify-center">
          <div className="flex flex-none justify-between w-auto mt-10">
            <div
              className="mx-4 flex items-center justify-center h-12 w-12 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white transition-all text-orange-500 cursor-pointer"
              onClick={sliderRef?.slickPrev}
            >
              <Image
                src="/assets/Icon/eva_arrow-back-fill.svg"
                alt="Arrow Back"
                width={24}
                height={24}
              />
            </div>
            <div
              className="flex items-center justify-center h-12 w-12 rounded-full bg-white border-orange-500 border hover:bg-orange-500 hover:text-white transition-all text-orange-500 cursor-pointer"
              onClick={sliderRef?.slickNext}
            >
              <Image
                src="/assets/Icon/eva_arrow-next-fill.svg"
                alt="Arrow Next"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimoni;
