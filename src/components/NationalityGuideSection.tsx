import React from 'react';
import { NationalRoundel, RtafRoundel } from './NationalRoundel';
import { CountryId } from '../data/aircraft';

const NATIONAL_DOCTRINES: {
  countryId: CountryId;
  titleTh: string;
  subtitleTh: string;
  signatureTh: string;
  roundelDescTh: string;
}[] = [
  {
    countryId: 'usa',
    titleTh: 'สหรัฐอเมริกา (USA)',
    subtitleTh: 'Lockheed Martin · General Dynamics',
    signatureTh:
      'เน้นโครงสร้างล่องหนทรงเพชรและฝาครอบห้องนักบินทรงหยดน้ำไร้กรอบ (F-22, F-35, F-16) ใช้แพนหางดิ่งคู่เอียงในรุ่นยุคที่ 5 และมักไม่ใช้ปีกคานาร์ด',
    roundelDescTh: 'ดาวห้าแฉกสีขาวบนวงกลมน้ำเงิน มีแถบขาว-แดงขนาบข้าง (USAF Star-and-Bar)',
  },
  {
    countryId: 'russia',
    titleTh: 'รัสเซีย (Russia)',
    subtitleTh: 'Sukhoi · Mikoyan',
    signatureTh:
      'เอกลักษณ์ลำตัวแบนกว้างวางเครื่องยนต์คู่ห่างกัน มีหางเสือตรงกลางระหว่างท่อไอเสีย ติดตั้งเซนเซอร์ IRST ทรงกลมหน้ากระจกนักบิน และมักใช้ลายพรางดิจิทัลฟ้า-เทา',
    roundelDescTh: 'ดาวห้าแฉกสีแดงขอบขาว-น้ำเงินของกองทัพอากาศรัสเซีย (Russian Red Star)',
  },
  {
    countryId: 'sweden',
    titleTh: 'สวีเดน (Sweden)',
    subtitleTh: 'Saab AB',
    signatureTh:
      'ออกแบบกะทัดรัดน้ำหนักเบาเพื่อขึ้นลงทางวิ่งสั้น (JAS 39 Gripen) ใช้ปีกสามเหลี่ยม+คานาร์ด แต่ใช้เครื่องยนต์เดี่ยวและช่องรับอากาศข้างลำตัว จึงเล็กกว่าค่ายยุโรปอื่นชัดเจน',
    roundelDescTh: 'วงกลมสีน้ำเงินประดับมงกุฎทองสามยอด (Three Crowns) หรือธง ทอ. ไทยในฝูงบิน 701',
  },
  {
    countryId: 'france',
    titleTh: 'ฝรั่งเศส (France)',
    subtitleTh: 'Dassault Aviation',
    signatureTh:
      'เส้นสายปีกสามเหลี่ยมโค้งมนกลมกลืน ใช้เครื่องยนต์คู่และช่องรับอากาศข้างลำตัวรูปกึ่งวงรี จุดสังเกตเด็ดขาดคือท่อเติมเชื้อเพลิงถาวรยื่นหน้าห้องนักบิน (Dassault Rafale)',
    roundelDescTh: 'วงกลมสามสี น้ำเงิน (ใน) · ขาว (กลาง) · แดง (นอก) ขอบเหลืองในบางรุ่น',
  },
  {
    countryId: 'europe',
    titleTh: 'ยุโรป 4 ชาติ (Eurofighter)',
    subtitleTh: 'UK · Germany · Italy · Spain',
    signatureTh:
      'Eurofighter Typhoon วางปีกคานาร์ดไว้ด้านหน้าสุดใกล้ปลายจมูก แยกห่างจากปีกหลักชัดเจน พร้อมช่องรับอากาศคู่ทรงสี่เหลี่ยมแบ่งครึ่งใต้คางลำตัว',
    roundelDescTh: 'แสดงเครื่องหมายประจำชาติของผู้ใช้งาน เช่น ตราวงกลม RAF หรือกากบาทเหล็กเยอรมัน',
  },
  {
    countryId: 'china',
    titleTh: 'จีน (China)',
    subtitleTh: 'Chengdu Aircraft Industry Group',
    signatureTh:
      'เฉิงตู J-20 เป็นเครื่องบินยุคที่ 5 ล่องหนเพียงรุ่นเดียวที่ผสานปีกคานาร์ดเข้ากับลำตัวยาวเรียวเป็นพิเศษ ช่องรับลม DSI ข้างลำตัว และแพนหางดิ่งคู่ขยับได้ทั้งบาน',
    roundelDescTh: 'ดาวห้าแฉกสีแดงมีขีดด้านข้างของกองทัพอากาศจีน (PLAAF Low-Visibility)',
  },
];

export const NationalityGuideSection: React.FC = () => {
  return (
    <section id="guide" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2">
            04. คู่มือจำแนกสัญชาติและตระกูลการออกแบบ
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            วิธีดูสัญชาติเครื่องบินรบจากรูปทรงและเครื่องหมาย
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            นอกจากเครื่องหมายประจำชาติ (Roundel) ที่ปีกและลำตัวแล้ว อุตสาหกรรมการบินแต่ละประเทศยังมี
            “ลายเซ็นทางอากาศพลศาสตร์” เฉพาะตัวที่ช่วยให้แยกสัญชาติได้ทันทีแม้เห็นเพียงเงาเครื่อง
          </p>
        </div>

        {/* 6-Country Doctrine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NATIONAL_DOCTRINES.map((doc) => (
            <div
              key={doc.countryId}
              className="border border-slate-200 rounded-xl p-6 bg-[#F8F9FA] flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <NationalRoundel countryId={doc.countryId} size={22} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{doc.titleTh}</h3>
                    <p className="text-xs text-slate-500">{doc.subtitleTh}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-700 leading-relaxed">{doc.signatureTh}</p>
              </div>

              <div className="pt-3 border-t border-slate-200 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">เครื่องหมายบนลำตัว: </span>
                {doc.roundelDescTh}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Cheat Sheet: Euro Canard Trio & RTAF Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-8 border border-slate-200 rounded-xl p-6 bg-white">
            <h3 className="text-base font-bold text-slate-900">
              จุดแยกเครื่องบินปีกสามเหลี่ยม+คานาร์ด 3 รุ่นยอดนิยม (ที่คนมักสับสนบ่อยที่สุด)
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="pt-3 sm:pt-0 sm:pr-4">
                <div className="text-sm font-bold text-slate-900">JAS 39 Gripen (สวีเดน)</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  ดูที่ท้ายเครื่อง: มี <strong>1 ท่อไอเสีย</strong> (เครื่องยนต์เดี่ยว) ช่องรับลมอยู่ข้างลำตัว
                </p>
              </div>
              <div className="pt-3 sm:pt-0 sm:px-4">
                <div className="text-sm font-bold text-slate-900">Dassault Rafale (ฝรั่งเศส)</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  ดูที่จมูกขวา: มี <strong>ท่อเติมเชื้อเพลิงยื่นถาวร</strong> เครื่องยนต์คู่ ช่องรับลมข้างลำตัวโค้งมน
                </p>
              </div>
              <div className="pt-3 sm:pt-0 sm:pl-4">
                <div className="text-sm font-bold text-slate-900">Eurofighter Typhoon (ยุโรป)</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  ดูที่ใต้คาง: มี <strong>ช่องรับลมสี่เหลี่ยมคู่ใต้คาง</strong> คานาร์ดอยู่ชิดปลายจมูกมาก
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 border border-slate-200 rounded-xl p-6 bg-[#F8F9FA] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <RtafRoundel size={22} />
                <h3 className="text-base font-bold text-slate-900">เครื่องหมายกองทัพอากาศไทย</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                หากพบ <strong>F-16</strong> หรือ <strong>JAS 39 Gripen</strong> ที่มีเครื่องหมายวงกลมสีแดง-ขาว-น้ำเงิน (หรือธงไตรรงค์ที่แพนหาง)
                แสดงว่าเป็นเครื่องที่ประจำการในกองทัพอากาศไทย (ทอ.) ซึ่งผลิตจากสหรัฐอเมริกาและสวีเดนตามลำดับ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
