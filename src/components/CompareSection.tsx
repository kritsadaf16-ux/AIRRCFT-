import React from 'react';
import { FIGHTER_AIRCRAFT, FighterAircraft } from '../data/aircraft';
import { NationalRoundel } from './NationalRoundel';
import { AircraftSilhouette } from './AircraftSilhouette';
import { ResilientImage } from './ResilientImage';

interface CompareSectionProps {
  compareIds: string[];
  onChangeSlot: (slotIndex: number, aircraftId: string) => void;
  onSelectAircraft: (aircraft: FighterAircraft) => void;
}

export const CompareSection: React.FC<CompareSectionProps> = ({
  compareIds,
  onChangeSlot,
  onSelectAircraft,
}) => {
  const selectedAircraft = compareIds.map(
    (id) => FIGHTER_AIRCRAFT.find((a) => a.id === id) || FIGHTER_AIRCRAFT[0]
  );

  return (
    <section id="compare" className="py-16 sm:py-20 border-t border-slate-200 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl pb-8">
          <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2">
            03. ตารางเปรียบเทียบแบบเคียงข้าง
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            เปรียบเทียบสมรรถนะและโครงสร้างข้ามสัญชาติ
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            เลือกรุ่นเครื่องบินรบที่ต้องการเปรียบเทียบสูงสุด 3 รุ่น เพื่อดูความแตกต่างของรูปทรงปีก
            สัญชาติ ความเร็วสูงสุด และรัศมีปฏิบัติการในตารางเดียว
          </p>
        </div>

        {/* Responsive Comparison Grid */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="w-48 p-5 align-top bg-slate-50/70 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  หัวข้อเปรียบเทียบ
                </th>
                {selectedAircraft.map((item, idx) => (
                  <th key={idx} className="p-5 align-top border-l border-slate-200 w-1/3">
                    <label className="sr-only" htmlFor={`compare-slot-${idx}`}>
                      เลือกเครื่องบินช่องที่ {idx + 1}
                    </label>
                    <select
                      id={`compare-slot-${idx}`}
                      value={item.id}
                      onChange={(e) => onChangeSlot(idx, e.target.value)}
                      className="w-full px-3 py-2 text-sm font-semibold text-slate-900 bg-[#F8F9FA] border border-slate-300 rounded-lg focus:border-[#1D4ED8] cursor-pointer"
                    >
                      {FIGHTER_AIRCRAFT.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.designation} {option.nickname} ({option.countryNameTh})
                        </option>
                      ))}
                    </select>

                    <div className="mt-4 aspect-[16/10] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.designation}
                        aircraftId={item.id}
                        fallbackTitle={item.designation}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <NationalRoundel countryId={item.countryId} size={18} />
                        <span>{item.countryNameTh}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectAircraft(item)}
                        className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        ดูข้อมูลเต็ม
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">โครงร่างมุมบน</td>
                {selectedAircraft.map((item, idx) => (
                  <td key={idx} className="p-4 border-l border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-lg bg-slate-900 text-sky-300 p-1.5 shrink-0">
                        <AircraftSilhouette aircraftId={item.id} className="w-full h-full" />
                      </div>
                      <div className="text-xs text-slate-600 leading-relaxed">
                        <div>{item.traits.hasCanards ? 'มีปีกคานาร์ดหน้า' : 'ไม่มีปีกคานาร์ด'}</div>
                        <div>
                          {item.traits.tailLayout === 'twin-canted'
                            ? 'แพนหางดิ่งคู่เอียง'
                            : 'แพนหางดิ่งเดี่ยว'}
                        </div>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">ยุค / บทบาทหลัก</td>
                {selectedAircraft.map((item, idx) => (
                  <td key={idx} className="p-4 border-l border-slate-200 text-slate-800">
                    <span className="font-semibold">{item.generationLabelTh}</span>
                    <span className="mx-1.5 text-slate-400">·</span>
                    <span>{item.roleTh}</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">ความเร็วสูงสุด</td>
                {selectedAircraft.map((item, idx) => (
                  <td
                    key={idx}
                    className="p-4 border-l border-slate-200 font-mono tabular-nums text-slate-900"
                  >
                    <span className="font-semibold">Mach {item.specs.maxSpeedMach}</span>
                    <span className="ml-2 text-xs text-slate-500">({item.specs.maxSpeedKmh})</span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">รัศมีปฏิบัติการรบ</td>
                {selectedAircraft.map((item, idx) => (
                  <td
                    key={idx}
                    className="p-4 border-l border-slate-200 font-mono tabular-nums text-slate-900"
                  >
                    {item.specs.combatRadiusKm}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">เพดานบินสูงสุด</td>
                {selectedAircraft.map((item, idx) => (
                  <td
                    key={idx}
                    className="p-4 border-l border-slate-200 font-mono tabular-nums text-slate-900"
                  >
                    {item.specs.serviceCeilingFt}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">เครื่องยนต์ / เรดาร์</td>
                {selectedAircraft.map((item, idx) => (
                  <td key={idx} className="p-4 border-l border-slate-200 text-xs text-slate-700 space-y-1">
                    <div className="font-mono">{item.specs.powerplant}</div>
                    <div className="font-mono text-slate-500">{item.specs.radar}</div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 bg-slate-50/70 font-medium text-slate-600">สถานะในไทย</td>
                {selectedAircraft.map((item, idx) => (
                  <td key={idx} className="p-4 border-l border-slate-200 text-xs">
                    {item.rtafActive ? (
                      <span className="font-semibold text-[#1D4ED8]">
                        ประจำการในกองทัพอากาศไทย
                      </span>
                    ) : (
                      <span className="text-slate-500">ไม่ได้ประจำการในไทย</span>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
