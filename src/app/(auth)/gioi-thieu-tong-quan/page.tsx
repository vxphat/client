import React from "react";
import Image from "next/image";

export default function LoginPage() {
  return (
    <>
      <div className="flex items-center justify-center bg-white pt-30 ">
        <div className="about text-lg font-bold flex justify-center items-center max-w-6xl">
          <div className="grid grid-cols-2 gap-5 w-full">
            {/* Image chiếm 2 dòng */}
            <div className="flex">
              <Image
                src="/CSBR_v4.png"
                width={700}
                height={400}
                alt="Baruco Logo"
                className="object-cover rounded-xl shadow-lg"
              />
            </div>

            {/* Tiêu đề */}
            <div className="">
              <h1 className="text-2xl font-bold text-green-600 leading-tight mb-6">
                GIỚI THIỆU VỀ CÔNG TY CỔ PHẦN CAO SU BÀ RỊA
              </h1>
              <p className="text-base font-normal text-gray-700 leading-relaxed text-justify">
                Tập đoàn Công nghiệp Cao su Việt Nam (VRG), tiền thân là Ban Cao
                su Nam Bộ, tháng 4 năm 1975 chuyển thành Tổng Cục Cao su, sau
                nhiều lần thay đổi mô hình tổ chức và tên gọi; ngày 26/12/2017,
                Thủ tướng Chính phủ đã phê duyệt phương án cổ phần hóa – Tập
                đoàn Công nghiệp Cao su Việt Nam. Ngày 22/05/2018, Tập đoàn tổ
                chức Đại hội đồng cổ đông lần đầu, ra mắt TẬP ĐOÀN CÔNG NGHIỆP
                CAO SU VIỆT NAM – CÔNG TY CỔ PHẦN và chính thức chuyển qua hoạt
                động theo mô hình Công ty Cổ phần kể từ ngày 01/06/2018.
              </p>
              <p className="text-base font-normal text-gray-700 leading-relaxed text-justify mt-6">
                Tập đoàn Công nghiệp Cao su Việt Nam hiện có 115 đơn vị thành
                viên, hoạt động trong nhiều lĩnh vực và ngành nghề trong đó tập
                trung vào 6 nhóm nghành kinh doanh chủ lực của Tập đoàn như:
                Trồng khai thác, chế biến và kinh doanh cao su thiên nhiên, chế
                biến gỗ, sản phẩm công nghiệp cao su, đầu tư kinh doanh hạ tầng
                khu công nghiệp, phát triển nông nghiệp quy mô lớn ứng dụng công
                nghệ cao và cơ giới hóa, năng lượng sạch và năng lượng tái tạo.
              </p>
            </div>
          </div>
        </div>
      </div>

      <main></main>
    </>
  );
}
