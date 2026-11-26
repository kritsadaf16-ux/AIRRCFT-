import React, { useMemo, useState } from 'react';
import { RotateCcw, ArrowUpRight } from 'lucide-react';
import { FIGHTER_AIRCRAFT, FighterAircraft, IntakeStyle, TailLayout } from '../data/aircraft';
import { NationalRoundel } from './NationalRoundel';
import { AircraftSilhouette } from './AircraftSilhouette';
import { ResilientImage } from './ResilientImage';

interface AircraftIdentifierProps {
  onSelectAircraft: (aircraft: FighterAircraft) => void;
}

type CanardFilter = 'any' | 'yes' | 'no';
type TailFilter = 'any' | TailLayout;
type EngineFilter = 'any' | '1' | '2';
type IntakeFilter = 'any' | IntakeStyle;
type StealthFilter = 'any' | 'yes' | 'no';

export const AircraftIdentifier: React.FC<AircraftIdentifierProps> = ({ onSelectAircraft }) => {
  const [canards, setCanards] = useState<CanardFilter>('any');
  const [tail, setTail] = useState<TailFilter>('any');
  const [engines, setEngines] = useState<EngineFilter>('any');
  const [intake, setIntake] = useState<IntakeFilter>('any');
  const [stealth, setStealth] = useState<StealthFilter>('any');

  const hasActiveFilters =
    canards !== 'any' ||
    tail !== 'any' ||
    engines !== 'any' ||
    intake !== 'any' ||
    stealth !== 'any';

  const resetFilters = () => {
    setCanards('any');
    setTail('any');
    setEngines('any');
    setIntake('any');
    setStealth('any');
  };

  const applyPreset = (preset: 'delta-canard' | 'stealth-twin' | 'single-engine') => {
    resetFilters();
    if (preset === 'delta-canard') {
      setCanards('yes');
    } else if (preset === 'stealth-twin') {
      setStealth('yes');
      setTail('twin-canted');
    } else if (preset === 'single-engine') {
      setEngines('1');
    }
  };

  const matches = useMemo(() => {
    return FIGHTER_AIRCRAFT.filter((item) => {
      if (canards === 'yes' && !item.traits.hasCanards) return false;
      if (canards === 'no' && item.traits.hasCanards) return false;
      if (tail !== 'any' && item.traits.tailLayout !== tail) return false;
      if (engines === '1' && item.traits.engineCount !== 1) return false;
      if (engines === '2' && item.traits.engineCount !== 2) return false;
      if (intake !== 'any' && item.traits.intakeStyle !== intake) return false;
      if (stealth === 'yes' && !item.traits.stealthShaping) return false;
      if (stealth === 'no' && item.traits.stealthShaping) return false;
      return true;
    });
  }, [canards, tail, engines, intake, stealth]);

  return (
    <section id="identifier" className="py-16 sm:py-20 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2">
              02. ระบบจำแนกรุ่นจากลักษณะภายนอก
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              ตัวช่วยระบุชนิดและสัญชาติเครื่องบินรบ
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              เลือกลักษณะโครงสร้างที่สังเกตเห็นจากภาพถ่ายหรือบนท้องฟ้า เช่น การมีปีกเล็กส่วนหน้า (Canards)
              จำนวนแพนหางดิ่ง และตำแหน่งช่องรับอากาศ เพื่อคัดกรองหาว่ารุ่นใดและสังกัดสัญชาติอะไร
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => applyPreset('delta-canard')}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ตัวอย่าง: ปีกสามเหลี่ยม+คานาร์ด
            </button>
            <button
              type="button"
              onClick={() => applyPreset('stealth-twin')}
              className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              ตัวอย่าง: ล่องหน หางคู่เอียง
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ล้างตัวเลือก</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Split Console: Controls (Left) + Live Matches (Right) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Parameter Selector Column */}
          <div className="lg:col-span-5 bg-[#F8F9FA] border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
            {/* Trait 1: Canards */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                1. ปีกเล็กส่วนหน้า (Canards หน้าปีกหลัก)
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 rounded-lg">
                {[
                  { id: 'any', label: 'ทั้งหมด' },
                  { id: 'yes', label: 'มีคานาร์ด' },
                  { id: 'no', label: 'ไม่มีคานาร์ด' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCanards(opt.id as CanardFilter)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      canards === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trait 2: Tail Count */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                2. แพนหางดิ่ง (Vertical Stabilizer)
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 rounded-lg">
                {[
                  { id: 'any', label: 'ทั้งหมด' },
                  { id: 'single', label: 'หางเดี่ยว (1)' },
                  { id: 'twin-canted', label: 'หางคู่เอียง (2)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTail(opt.id as TailFilter)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      tail === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trait 3: Engine Count */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                3. จำนวนเครื่องยนต์ / ท่อไอเสียท้าย
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 rounded-lg">
                {[
                  { id: 'any', label: 'ทั้งหมด' },
                  { id: '1', label: '1 เครื่องยนต์' },
                  { id: '2', label: '2 เครื่องยนต์' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEngines(opt.id as EngineFilter)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      engines === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trait 4: Air Intake */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                4. ตำแหน่งช่องรับอากาศ (Air Intake)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'any', label: 'ไม่ระบุตำแหน่ง' },
                  { id: 'chin-single', label: 'ใต้คางเดี่ยว (แบบ F-16)' },
                  { id: 'chin-twin', label: 'ใต้คาง/ใต้ปีกคู่' },
                  { id: 'side-diverterless', label: 'ข้างลำตัวนูน DSI (ล่องหน)' },
                  { id: 'side-conventional', label: 'ข้างลำตัวปกติ' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setIntake(opt.id as IntakeFilter)}
                    className={`py-2 px-3 text-xs font-medium rounded-lg border text-left transition-colors truncate cursor-pointer ${
                      intake === opt.id
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Trait 5: Stealth Shaping */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                5. รูปทรงล่องหนลดเรดาร์ (Stealth ยุคที่ 5)
              </span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 rounded-lg">
                {[
                  { id: 'any', label: 'ทั้งหมด' },
                  { id: 'yes', label: 'ล่องหน (ยุค 5)' },
                  { id: 'no', label: 'มาตรฐาน (ยุค 4/4.5)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStealth(opt.id as StealthFilter)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      stealth === opt.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Results Panel */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="text-sm font-semibold text-slate-900">
                ผลการจำแนกรุ่นที่ตรงกัน{' '}
                <span className="font-mono tabular-nums text-[#1D4ED8] ml-1">
                  ({matches.length} / {FIGHTER_AIRCRAFT.length} รุ่น)
                </span>
              </div>
              <span className="text-xs text-slate-500">
                คลิกที่การ์ดเพื่อดูจุดสังเกตและภาพถ่ายเต็ม
              </span>
            </div>

            {matches.length === 0 ? (
              <div className="border border-slate-200 rounded-xl p-10 text-center bg-[#F8F9FA]">
                <p className="text-base font-semibold text-slate-900">
                  ไม่พบรุ่นเครื่องบินที่ตรงกับเงื่อนไขทั้งหมดพร้อมกัน
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  ลองปรับเปลี่ยนตัวเลือกบางข้อ เช่น ตำแหน่งช่องรับอากาศ หรือล้างตัวเลือกเพื่อเริ่มใหม่
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  ล้างตัวเลือกทั้งหมด
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectAircraft(item)}
                    className="group text-left bg-white border border-slate-200 hover:border-slate-900 rounded-xl overflow-hidden transition-colors flex flex-col cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full bg-slate-100 overflow-hidden relative">
                      <ResilientImage
                        src={item.imageUrl}
                        alt={`${item.designation} ${item.nickname}`}
                        aircraftId={item.id}
                        fallbackTitle={item.designation}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                      <div className="absolute bottom-2 right-2 w-12 h-12 rounded-lg bg-slate-950/75 text-white p-1.5 backdrop-blur-xs">
                        <AircraftSilhouette aircraftId={item.id} className="w-full h-full" />
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <NationalRoundel countryId={item.countryId} size={16} />
                          <span className="font-semibold text-slate-800">{item.countryNameTh}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.generationLabelTh}</span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <h3 className="text-base font-bold text-slate-900">
                            {item.designation} {item.nickname}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors shrink-0" />
                        </div>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {item.spottingCuesTh[0]}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500 font-mono tabular-nums">
                        <span>{item.traits.engineCount} ENG</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.traits.hasCanards ? 'CANARD' : 'NO CANARD'}</span>
                        <span aria-hidden="true">·</span>
                        <span>MACH {item.specs.maxSpeedMach}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
