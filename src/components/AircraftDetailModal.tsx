import React, { useEffect, useState } from 'react';
import { X, Eye, Compass, ShieldCheck } from 'lucide-react';
import { FighterAircraft } from '../data/aircraft';
import { NationalRoundel, RtafRoundel } from './NationalRoundel';
import { AircraftSilhouette } from './AircraftSilhouette';
import { ResilientImage } from './ResilientImage';

interface AircraftDetailModalProps {
  aircraft: FighterAircraft | null;
  onClose: () => void;
  onAddToCompare: (id: string) => void;
  isCompared: boolean;
}

export const AircraftDetailModal: React.FC<AircraftDetailModalProps> = ({
  aircraft,
  onClose,
  onAddToCompare,
  isCompared,
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'blueprint'>('photo');

  useEffect(() => {
    setViewMode('photo');
  }, [aircraft?.id]);

  useEffect(() => {
    if (!aircraft) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [aircraft, onClose]);

  if (!aircraft) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-aircraft-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-[#F8F9FA]">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-slate-600 mb-1.5">
              <NationalRoundel countryId={aircraft.countryId} size={18} />
              <span className="font-semibold text-slate-800">{aircraft.countryNameTh}</span>
              <span aria-hidden="true">·</span>
              <span>{aircraft.generationLabelTh}</span>
              <span aria-hidden="true">·</span>
              <span>{aircraft.roleTh}</span>
            </div>
            <h2
              id="modal-aircraft-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            >
              {aircraft.designation} {aircraft.nickname}{' '}
              <span className="font-normal text-slate-500 text-base sm:text-lg">
                — {aircraft.thaiTitle}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างรายละเอียด"
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8">
          {/* Media Stage + View Switcher */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                <button
                  type="button"
                  onClick={() => setViewMode('photo')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'photo'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ภาพถ่ายจริง
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    viewMode === 'blueprint'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  โครงร่างมุมบน (Silhouette)
                </button>
              </div>

              <button
                type="button"
                onClick={() => onAddToCompare(aircraft.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCompared
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:border-slate-900 hover:text-slate-900'
                }`}
              >
                {isCompared ? 'อยู่ในตารางเปรียบเทียบแล้ว' : 'เพิ่มเข้าตารางเปรียบเทียบ'}
              </button>
            </div>

            {viewMode === 'photo' ? (
              <figure>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  <ResilientImage
                    src={aircraft.imageUrl}
                    alt={`${aircraft.designation} ${aircraft.nickname} (${aircraft.countryNameTh})`}
                    aircraftId={aircraft.id}
                    fallbackTitle={`${aircraft.designation} ${aircraft.nickname}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-slate-500">
                  {aircraft.imageCaptionTh}
                </figcaption>
              </figure>
            ) : (
              <div className="aspect-[16/10] w-full rounded-lg border border-slate-200 bg-[#0F172A] text-slate-100 flex flex-col items-center justify-center p-6">
                <AircraftSilhouette aircraftId={aircraft.id} className="w-56 h-56 text-sky-300" />
                <p className="mt-3 text-xs font-mono text-slate-300">
                  PLANFORM SILHOUETTE · {aircraft.designation} · LENGTH {aircraft.specs.lengthM} · WINGSPAN{' '}
                  {aircraft.specs.wingspanM}
                </p>
              </div>
            )}
          </div>

          {/* Summary & Nationality Identification */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 border-t border-slate-200">
            <div className="md:col-span-7 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">ภาพรวมและประวัติการพัฒนา</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{aircraft.summaryTh}</p>

              <div className="pt-2">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  ประเทศผู้ใช้งานหลัก
                </h4>
                <p className="text-sm text-slate-800">{aircraft.operatorsTh.join(' · ')}</p>
                {aircraft.rtafActive && (
                  <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#1D4ED8]">
                    <RtafRoundel size={16} />
                    <span>ประจำการจริงในกองทัพอากาศไทย (Royal Thai Air Force)</span>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-5 bg-[#F8F9FA] border border-slate-200 rounded-lg p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Compass className="w-4 h-4 text-[#1D4ED8]" />
                <span>การระบุสัญชาติและเครื่องหมาย</span>
              </div>
              <div className="flex items-center gap-3 py-2 border-y border-slate-200">
                <NationalRoundel countryId={aircraft.countryId} size={28} />
                <div>
                  <div className="text-sm font-semibold text-slate-900">{aircraft.countryNameTh}</div>
                  <div className="text-xs text-slate-500">{aircraft.countryNameEn}</div>
                </div>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{aircraft.nationalityClueTh}</p>
            </div>
          </div>

          {/* Spotter's Visual Recognition Keys */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Eye className="w-4 h-4 text-[#1D4ED8]" />
              <span>จุดสังเกตเฉพาะรุ่นสำหรับผู้ดูเครื่องบิน (Visual Recognition Keys)</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aircraft.spottingCuesTh.map((cue, idx) => (
                <li
                  key={idx}
                  className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5 leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8] mr-2">
                    0{idx + 1}.
                  </span>
                  {cue}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Specifications Table */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <ShieldCheck className="w-4 h-4 text-[#1D4ED8]" />
              <span>ข้อมูลจำเพาะทางเทคนิค (Technical Specifications)</span>
            </div>
            <dl className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200 rounded-lg overflow-hidden">
              <div className="p-3.5 border-r border-b border-slate-200 bg-white">
                <dt className="text-xs text-slate-500">ความเร็วสูงสุด</dt>
                <dd className="mt-1 text-base font-mono font-semibold text-slate-900 tabular-nums">
                  Mach {aircraft.specs.maxSpeedMach}
                </dd>
                <dd className="text-xs text-slate-500 tabular-nums">{aircraft.specs.maxSpeedKmh}</dd>
              </div>
              <div className="p-3.5 border-r border-b border-slate-200 bg-white">
                <dt className="text-xs text-slate-500">รัศมีทำการรบ</dt>
                <dd className="mt-1 text-base font-mono font-semibold text-slate-900 tabular-nums">
                  {aircraft.specs.combatRadiusKm}
                </dd>
                <dd className="text-xs text-slate-500">เพดานบิน {aircraft.specs.serviceCeilingFt}</dd>
              </div>
              <div className="p-3.5 border-r border-b border-slate-200 bg-white">
                <dt className="text-xs text-slate-500">มิติ (ยาว × กางปีก)</dt>
                <dd className="mt-1 text-base font-mono font-semibold text-slate-900 tabular-nums">
                  {aircraft.specs.lengthM} × {aircraft.specs.wingspanM}
                </dd>
                <dd className="text-xs text-slate-500">
                  {aircraft.traits.engineCount === 2 ? 'เครื่องยนต์คู่' : 'เครื่องยนต์เดี่ยว'}
                </dd>
              </div>
              <div className="p-3.5 border-r border-b border-slate-200 bg-white">
                <dt className="text-xs text-slate-500">ผู้ผลิต / ปีบินครั้งแรก</dt>
                <dd className="mt-1 text-sm font-semibold text-slate-900 truncate">
                  {aircraft.manufacturer}
                </dd>
                <dd className="text-xs font-mono text-slate-500 tabular-nums">
                  First Flight {aircraft.firstFlightYear}
                </dd>
              </div>
              <div className="col-span-2 p-3.5 border-r border-b border-slate-200 bg-slate-50/70">
                <dt className="text-xs text-slate-500">ขุมกำลัง (Powerplant)</dt>
                <dd className="mt-1 text-sm font-mono font-medium text-slate-800">
                  {aircraft.specs.powerplant}
                </dd>
              </div>
              <div className="col-span-2 p-3.5 border-r border-b border-slate-200 bg-slate-50/70">
                <dt className="text-xs text-slate-500">ระบบเรดาร์หลัก (Radar)</dt>
                <dd className="mt-1 text-sm font-mono font-medium text-slate-800">
                  {aircraft.specs.radar}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};
