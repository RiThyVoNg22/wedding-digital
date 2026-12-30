import { wedding } from '@/config/wedding';
import { Divider } from '@/components/Ornaments';

export function InvitationCards() {
  return (
    <section id="information" className="space-y-6 px-4 pt-8">
      <article className="invite-panel relative px-6 text-center">
        <h2 className="section-title text-[1.7rem] leading-snug">{wedding.titleKm}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 font-khmer text-[13px] leading-5 text-blush-700">
          <div>
            <p>{wedding.groom.fatherKm}</p>
            <p>{wedding.groom.motherKm}</p>
          </div>
          <div>
            <p>{wedding.bride.fatherKm}</p>
            <p>{wedding.bride.motherKm}</p>
          </div>
        </div>
        <div className="mt-4 space-y-1 font-khmer text-[13px] leading-5 text-blush-700">
          {wedding.parentsInviteKm.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div>
            <p className="font-khmer text-xs text-blush-500">កូនប្រុសនាម</p>
            <p className="font-khmer text-base text-blush-800">{wedding.groom.nameKm}</p>
          </div>
          <p className="font-khmer text-lg text-blush-600">ជាគូនឹង</p>
          <div>
            <p className="font-khmer text-xs text-blush-500">កូនស្រីនាម</p>
            <p className="font-khmer text-base text-blush-800">{wedding.bride.nameKm}</p>
          </div>
        </div>
        <Divider />
        <div className="space-y-1 font-khmer text-[13px] leading-5 text-blush-700">
          <p>ដែលនឹងប្រព្រឹត្តទៅនៅ</p>
          <p>
            {wedding.date.weekdayKm} ទី {wedding.date.day} {wedding.date.monthKm} ឆ្នាំ {wedding.date.year}
          </p>
          <p>{wedding.date.timeKm}</p>
          <p>{wedding.date.lunarKm}</p>
          <p>ស្ថិតនៅ {wedding.venue.nameKm}</p>
          <p>ដោយមេត្រីភាព ។ សូមអរគុណ !</p>
        </div>
      </article>

      <article className="invite-panel relative px-6 py-14 text-center">
        <p className="font-cinzel text-sm tracking-[0.28em] text-blush-600">THE WEDDING OF</p>
        <h2 className="mt-5 font-script text-[2.15rem] leading-tight text-blush-700">{wedding.groom.nameEn}</h2>
        <p className="my-2 font-script text-3xl text-blush-500">&</p>
        <h2 className="font-script text-[2.15rem] leading-tight text-blush-700">{wedding.bride.nameEn}</h2>
        <div className="mt-6 space-y-1 font-cinzel text-sm tracking-[0.12em] text-blush-700">
          {wedding.englishInvite.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-3 items-center gap-2 font-cinzel text-blush-800">
          <p className="text-sm tracking-[0.18em]">{wedding.date.weekdayEn}</p>
          <div className="border-x border-[#c9a36a]/50 py-1">
            <p className="text-xs tracking-[0.2em]">{wedding.date.monthEn}</p>
            <p className="text-3xl leading-none">{wedding.date.day}TH</p>
            <p className="text-sm">{wedding.date.year}</p>
          </div>
          <p className="text-sm tracking-[0.12em]">{wedding.date.timeEn}</p>
        </div>
        <p className="mt-6 font-cinzel text-sm leading-6 tracking-[0.08em] text-blush-700">
          AT {wedding.venue.nameEn}
        </p>
        <p className="mt-4 font-cinzel text-sm tracking-[0.08em] text-blush-700">
          YOUR PRESENCE WOULD BE OUR GREATEST JOY!
        </p>
        <p className="mt-2 font-cinzel text-sm tracking-[0.16em] text-blush-700">THANK YOU !</p>
      </article>
    </section>
  );
}
