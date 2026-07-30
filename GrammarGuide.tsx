import React from 'react';
import { BookOpen, Sparkles, CheckCircle, Info } from 'lucide-react';

export const GrammarGuide: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 md:p-8 space-y-2 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-black uppercase tracking-widest shadow-sm">
          <BookOpen className="w-4 h-4" />
          <span>Քերականության ուղեցույց</span>
        </div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Իսպաներենի ժամանակները: Presente & Pasado 📚
        </h2>
        <p className="text-slate-600 text-sm font-medium">
          Վերջավորությունների և կանոնների հարմար տեղեկատու Գոռի և Գայանեի համար:
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Present Tense Guide */}
        <div className="bg-amber-50/80 border-4 border-amber-300 rounded-[32px] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b-2 border-amber-200 pb-3">
            <h3 className="text-xl font-black text-amber-950">☀️ Presente (Ներկա)</h3>
            <span className="text-xs px-3 py-1 rounded-full bg-amber-200 text-amber-950 font-black uppercase">
              Ներկա
            </span>
          </div>

          <p className="text-xs font-semibold text-slate-700">
            Օգտագործվում է կանոնավոր գործողությունների, սովորությունների, փաստերի և ընթացիկ պահի համար:
          </p>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-amber-900 tracking-wider">Կանոնավոր բայերի վերջավորությունները:</h4>
            
            <div className="overflow-x-auto text-xs font-bold">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-amber-300 text-slate-700">
                    <th className="p-2">Դերանուն</th>
                    <th className="p-2 text-amber-900">-AR</th>
                    <th className="p-2 text-amber-900">-ER</th>
                    <th className="p-2 text-amber-900">-IR</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-amber-200/80 text-slate-900">
                  <tr>
                    <td className="p-2 font-black text-slate-800">Yo (Ես)</td>
                    <td className="p-2 text-amber-950 font-black">-o (hablo)</td>
                    <td className="p-2 text-amber-950 font-black">-o (como)</td>
                    <td className="p-2 text-amber-950 font-black">-o (vivo)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Tú (Դու)</td>
                    <td className="p-2">-as (hablas)</td>
                    <td className="p-2">-es (comes)</td>
                    <td className="p-2">-es (vives)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Él / Ella (Նա)</td>
                    <td className="p-2">-a (habla)</td>
                    <td className="p-2">-e (come)</td>
                    <td className="p-2">-e (vive)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Nosotros (Մենք)</td>
                    <td className="p-2">-amos</td>
                    <td className="p-2">-emos</td>
                    <td className="p-2">-imos</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Vosotros (Դուք)</td>
                    <td className="p-2">-áis</td>
                    <td className="p-2">-éis</td>
                    <td className="p-2">-ís</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Ellos (Նրանք)</td>
                    <td className="p-2">-an</td>
                    <td className="p-2">-en</td>
                    <td className="p-2">-en</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Past Tense Guide */}
        <div className="bg-emerald-50/80 border-4 border-emerald-300 rounded-[32px] p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b-2 border-emerald-200 pb-3">
            <h3 className="text-xl font-black text-emerald-950">🌙 Pasado (Անցյալ)</h3>
            <span className="text-xs px-3 py-1 rounded-full bg-emerald-200 text-emerald-950 font-black uppercase">
              Ավարտված
            </span>
          </div>

          <p className="text-xs font-semibold text-slate-700">
            Օգտագործվում է անցյալի կոնկրետ իրադարձությունների համար (երեկ, անցյալ ամառ, 2025 թվականին):
          </p>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-emerald-900 tracking-wider">Կանոնավոր բայերի վերջավորությունները:</h4>
            
            <div className="overflow-x-auto text-xs font-bold">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b-2 border-emerald-300 text-slate-700">
                    <th className="p-2">Դերանուն</th>
                    <th className="p-2 text-emerald-900">-AR (hablar)</th>
                    <th className="p-2 text-emerald-900">-ER / -IR (comer)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-200/80 text-slate-900">
                  <tr>
                    <td className="p-2 font-black text-slate-800">Yo (Ես)</td>
                    <td className="p-2 text-emerald-950 font-black">-é (hablé)</td>
                    <td className="p-2 text-emerald-950 font-black">-í (comí / viví)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Tú (Դու)</td>
                    <td className="p-2">-aste (hablaste)</td>
                    <td className="p-2">-iste (comiste)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Él / Ella (Նա)</td>
                    <td className="p-2">-ó (habló)</td>
                    <td className="p-2">-ió (comió)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Nosotros (Մենք)</td>
                    <td className="p-2">-amos (hablamos)</td>
                    <td className="p-2">-imos (comimos)</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Vosotros (Դուք)</td>
                    <td className="p-2">-asteis</td>
                    <td className="p-2">-isteis</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-black text-slate-800">Ellos (Նրանք)</td>
                    <td className="p-2">-aron</td>
                    <td className="p-2">-ieron</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Irregular Verbs Box */}
      <div className="bg-white border-b-[8px] border-slate-200 rounded-[32px] p-6 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-indigo-950 font-black text-lg">
          <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-400" />
          <span>Հիմնական անկանոն բայերը (Irregulares)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold">
          <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-200 space-y-1.5 shadow-sm">
            <div className="font-black text-amber-950 text-base">Ir (Գնալ)</div>
            <div className="text-slate-700">☀️ Presente: voy, vas, va, vamos...</div>
            <div className="text-emerald-800 font-black">🌙 Pasado: fui, fuiste, fue, fuimos...</div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-200 space-y-1.5 shadow-sm">
            <div className="font-black text-amber-950 text-base">Hacer (Անել)</div>
            <div className="text-slate-700">☀️ Presente: hago, haces, hace...</div>
            <div className="text-emerald-800 font-black">🌙 Pasado: hice, hiciste, hizo...</div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border-2 border-amber-200 space-y-1.5 shadow-sm">
            <div className="font-black text-amber-950 text-base">Estar (Լինել / Գտնվել)</div>
            <div className="text-slate-700">☀️ Presente: estoy, estás, está...</div>
            <div className="text-emerald-800 font-black">🌙 Pasado: estuve, estuviste, estuvo...</div>
          </div>
        </div>
      </div>
    </div>
  );
};
