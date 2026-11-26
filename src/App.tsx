import React, { useMemo, useState } from 'react';
import { Search, X, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import {
  COUNTRIES,
  CountryId,
  FIGHTER_AIRCRAFT,
  FighterAircraft,
  HERO_IMAGE_URL,
} from './data/aircraft';
import { Header } from './components/Header';
import { NationalRoundel, RtafRoundel } from './components/NationalRoundel';
import { AircraftSilhouette } from './components/AircraftSilhouette';
import { ResilientImage } from './components/ResilientImage';
import { AircraftIdentifier } from './components/AircraftIdentifier';
import { CompareSection } from './components/CompareSection';
import { NationalityGuideSection } from './components/NationalityGuideSection';
import { AircraftDetailModal } from './components/AircraftDetailModal';

type CountryFilter = 'all' | 'rtaf' | CountryId;
type GenerationFilter = 'all' | '5th' | '4th-series';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState<CountryFilter>('all');
  const [genFilter, setGenFilter] = useState<GenerationFilter>('all');
  const [selectedAircraft, setSelectedAircraft] = useState<FighterAircraft | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([
    'f22-raptor',
    'jas39-gripen',
    'su57-felon',
  ]);

  const filteredAircraft = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FIGHTER_AIRCRAFT.filter((item) => {
      if (countryFilter === 'rtaf' && !item.rtafActive) return false;
      if (countryFilter !== 'all' && countryFilter !== 'rtaf' && item.countryId !== countryFilter) {
        return false;
      }

      if (genFilter === '5th' && item.generation !== '5th') return false;
      if (genFilter === '4th-series' && item.generation === '5th') return false;

      if (!q) return true;
      const haystack = [
        item.designation,
        item.nickname,
        item.thaiTitle,
        item.countryNameTh,
        item.countryNameEn,
        item.manufacturer,
        item.roleTh,
        ...item.operatorsTh,
        ...item.spottingCuesTh,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [searchQuery, countryFilter, genFilter]);

  const handleJumpToIdentifier = () => {
    const el = document.getElementById('identifier');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCompare = (aircraftId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(aircraftId)) return prev;
      return [aircraftId, prev[0], prev[1]];
    });
  };

  const handleChangeCompareSlot = (slotIndex: number, aircraftId: string) => {
    setCompareIds((prev) => prev.map((id, idx) => (idx === slotIndex ? aircraftId : id)));
  };

  const clearCatalogFilters = () => {
    setSearchQuery('');
    setCountryFilter('all');
    setGenFilter('all');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Header onJumpToIdentifier={handleJumpToIdentifier} />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Copy & Instant Search */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2.5">
                    คลังข้อมูลและคู่มือสังเกตการณ์ทางอากาศ
                  </p>
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 tracking-tight leading-[1.2]">
                    ค้นหาและระบุชนิดเครื่องบินรบ พร้อมสัญชาติและจุดสังเกตจริง
                  </h1>
                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    สำรวจภาพถ่ายจริง โครงร่างปีกมุมบน และข้อมูลสมรรถนะของเครื่องบินขับไล่หลักจาก
                    6 กลุ่มสัญชาติทั่วโลก รวมถึงรุ่นที่ประจำการในกองทัพอากาศไทย
                  </p>
                </div>

                {/* Quick Search Input */}
                <div className="space-y-3">
                  <div className="relative">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ค้นหาชื่อรุ่น รหัส หรือสัญชาติ (เช่น F-16, Gripen, รัสเซีย, ไทย)..."
                      aria-label="ค้นหาเครื่องบินรบตามชื่อรุ่นหรือสัญชาติ"
                      className="w-full pl-10 pr-10 py-3 text-sm bg-[#F8F9FA] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D4ED8] transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="ล้างคำค้นหา"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="#catalog"
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      ดูคลังเครื่องบินทั้งหมด
                    </a>
                    <button
                      type="button"
                      onClick={handleJumpToIdentifier}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-900 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      <span>จำแนกรุ่นจากรูปทรงปีก</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Hero Image Frame */}
              <div className="lg:col-span-6">
                <div className="relative h-72 sm:h-96 lg:h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
                  <ResilientImage
                    src={HERO_IMAGE_URL}
                    alt="เครื่องบินขับไล่ล่องหนยุคที่ 5 ขณะบินลาดตระเวนเหนือชั้นเมฆ"
                    aircraftId="f22-raptor"
                    fallbackTitle="ภาพเครื่องบินขับไล่ยุคที่ 5"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent text-white">
                    <p className="text-xs text-slate-300 font-mono">
                      LOCKHEED MARTIN F-22A RAPTOR · สหรัฐอเมริกา
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      สังเกตแพนหางดิ่งคู่เอียงออกและปีกทรงเพชร — เอกลักษณ์เครื่องบินขับไล่ยุคที่ 5
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Summary Strip below Hero Split */}
            <dl className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <dt className="text-xs text-slate-500">แบบอากาศยานในคลัง</dt>
                <dd className="mt-1 text-2xl font-mono font-semibold text-slate-900 tabular-nums">
                  {FIGHTER_AIRCRAFT.length} รุ่นหลัก
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">กลุ่มสัญชาติผู้ผลิต</dt>
                <dd className="mt-1 text-2xl font-mono font-semibold text-slate-900 tabular-nums">
                  {COUNTRIES.length} สัญชาติ
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">เกณฑ์จำแนกรูปทรง</dt>
                <dd className="mt-1 text-2xl font-mono font-semibold text-slate-900 tabular-nums">
                  5 จุดสังเกต
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">ประจำการในกองทัพอากาศไทย</dt>
                <dd className="mt-1 text-2xl font-mono font-semibold text-[#1D4ED8] tabular-nums">
                  {FIGHTER_AIRCRAFT.filter((a) => a.rtafActive).length} รุ่น (F-16 · Gripen)
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Section 01: Fighter Catalog & Nationality Filter */}
        <section id="catalog" className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8] tracking-wide mb-2">
                  01. ทำเนียบเครื่องบินรบแยกตามสัญชาติ
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  คลังข้อมูล ภาพถ่าย และสัญชาติเครื่องบินขับไล่
                </h2>
              </div>

              <div className="text-xs font-mono text-slate-500 tabular-nums">
                แสดง {filteredAircraft.length} จาก {FIGHTER_AIRCRAFT.length} รุ่น
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Nationality Filter Tabs */}
              <div
                role="tablist"
                aria-label="กรองตามสัญชาติ"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={countryFilter === 'all'}
                  onClick={() => setCountryFilter('all')}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    countryFilter === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  ทุกสัญชาติ
                </button>
                {COUNTRIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={countryFilter === c.id}
                    onClick={() => setCountryFilter(c.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      countryFilter === c.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <NationalRoundel countryId={c.id} size={15} />
                    <span>{c.nameTh}</span>
                  </button>
                ))}
                <button
                  type="button"
                  role="tab"
                  aria-selected={countryFilter === 'rtaf'}
                  onClick={() => setCountryFilter('rtaf')}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    countryFilter === 'rtaf'
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-[#1D4ED8] border-blue-200 hover:border-[#1D4ED8]'
                  }`}
                >
                  <RtafRoundel size={14} />
                  <span>ใช้งานในไทย (ทอ.)</span>
                </button>
              </div>

              {/* Generation Segmented Control */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto shrink-0">
                {[
                  { id: 'all', label: 'ทุกยุค' },
                  { id: '5th', label: 'ยุคที่ 5 (Stealth)' },
                  { id: '4th-series', label: 'ยุคที่ 4 / 4.5' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGenFilter(g.id as GenerationFilter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      genFilter === g.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Aircraft Grid */}
            {filteredAircraft.length === 0 ? (
              <div className="mt-10 bg-white border border-slate-200 rounded-xl p-12 text-center">
                <p className="text-base font-semibold text-slate-900">
                  ไม่พบเครื่องบินรบที่ตรงกับคำค้นหา “{searchQuery}”
                </p>
                <p className="mt-1.5 text-sm text-slate-600">
                  ลองค้นหาด้วยชื่อรุ่น (เช่น F-22, Su-57, Rafale, J-20) หรือล้างตัวกรองสัญชาติ
                </p>
                <button
                  type="button"
                  onClick={clearCatalogFilters}
                  className="mt-5 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  แสดงเครื่องบินทั้งหมด
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredAircraft.map((aircraft) => (
                  <article
                    key={aircraft.id}
                    className="group bg-white border border-slate-200 hover:border-slate-900 rounded-xl overflow-hidden transition-colors flex flex-col"
                  >
                    {/* Card Media */}
                    <button
                      type="button"
                      onClick={() => setSelectedAircraft(aircraft)}
                      className="text-left focus:outline-none flex-1 flex flex-col cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden relative">
                        <ResilientImage
                          src={aircraft.imageUrl}
                          alt={`${aircraft.designation} ${aircraft.nickname} — ${aircraft.countryNameTh}`}
                          aircraftId={aircraft.id}
                          fallbackTitle={aircraft.designation}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                        <div className="absolute top-2.5 right-2.5 w-10 h-10 rounded-lg bg-slate-950/70 text-white p-1.5 backdrop-blur-xs">
                          <AircraftSilhouette aircraftId={aircraft.id} className="w-full h-full" />
                        </div>
                      </div>

                      {/* Card Body — Zero-pill metadata */}
                      <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                        <div>
                          {/* Unboxed inline metadata with roundel + middot */}
                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <NationalRoundel countryId={aircraft.countryId} size={16} />
                            <span className="font-semibold text-slate-900 truncate">
                              {aircraft.countryNameTh}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="whitespace-nowrap">{aircraft.generationLabelTh}</span>
                          </div>

                          <div className="mt-2 flex items-start justify-between gap-2">
                            <h3 className="text-lg font-bold text-slate-900 leading-snug">
                              {aircraft.designation} {aircraft.nickname}
                            </h3>
                            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors mt-1 shrink-0" />
                          </div>

                          <p className="mt-0.5 text-xs text-slate-500">{aircraft.thaiTitle}</p>

                          <p className="mt-3 text-xs text-slate-700 leading-relaxed line-clamp-2">
                            {aircraft.spottingCuesTh[0]}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                          <span>Mach {aircraft.specs.maxSpeedMach}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {aircraft.traits.engineCount === 2 ? '2 เครื่องยนต์' : '1 เครื่องยนต์'}
                          </span>
                          {aircraft.rtafActive ? (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-sans font-semibold text-[#1D4ED8]">
                                ทอ. ไทย
                              </span>
                            </>
                          ) : (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{aircraft.serviceEntryYear}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 02: Interactive Visual Aircraft Identifier */}
        <AircraftIdentifier onSelectAircraft={setSelectedAircraft} />

        {/* Section 03: Side-by-Side Comparison */}
        <CompareSection
          compareIds={compareIds}
          onChangeSlot={handleChangeCompareSlot}
          onSelectAircraft={setSelectedAircraft}
        />

        {/* Section 04: Nationality Recognition Guide */}
        <NationalityGuideSection />
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-900">AeroSpotter ทำเนียบเครื่องบินรบ</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>แหล่งข้อมูลอ้างอิงเพื่อการศึกษาและจำแนกชนิดอากาศยานทางทหาร</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#catalog" className="hover:text-slate-900 transition-colors">
              คลังเครื่องบินรบ
            </a>
            <a href="#identifier" className="hover:text-slate-900 transition-colors">
              ตัวช่วยระบุรุ่น
            </a>
            <a href="#compare" className="hover:text-slate-900 transition-colors">
              เปรียบเทียบสมรรถนะ
            </a>
            <a href="#guide" className="hover:text-slate-900 transition-colors">
              หลักการสังเกตสัญชาติ
            </a>
          </div>
        </div>
      </footer>

      {/* Aircraft Detail Modal */}
      <AircraftDetailModal
        aircraft={selectedAircraft}
        onClose={() => setSelectedAircraft(null)}
        onAddToCompare={handleAddToCompare}
        isCompared={selectedAircraft ? compareIds.includes(selectedAircraft.id) : false}
      />
    </div>
  );
}
