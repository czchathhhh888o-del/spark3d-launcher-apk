import React, { useMemo, useState } from 'react';

type CalcTab = 'salary' | 'zakat' | 'age';

function computePakistanSalaryTax(monthlyPkr: number): {
  annualGross: number;
  annualTax: number;
  monthlyTax: number;
  monthlyNet: number;
  effectivePct: number;
} {
  const annual = Math.max(0, monthlyPkr) * 12;
  let annualTax = 0;

  if (annual <= 600_000) {
    annualTax = 0;
  } else if (annual <= 1_200_000) {
    annualTax = (annual - 600_000) * 0.01;
  } else if (annual <= 2_200_000) {
    annualTax = 6_000 + (annual - 1_200_000) * 0.11;
  } else if (annual <= 3_200_000) {
    annualTax = 116_000 + (annual - 2_200_000) * 0.23;
  } else if (annual <= 4_100_000) {
    annualTax = 346_000 + (annual - 3_200_000) * 0.30;
  } else {
    annualTax = 616_000 + (annual - 4_100_000) * 0.35;
  }

  const monthlyTax = annualTax / 12;
  const monthlyNet = Math.max(0, monthlyPkr - monthlyTax);
  const effectivePct = annual > 0 ? (annualTax / annual) * 100 : 0;

  return {
    annualGross: Math.round(annual),
    annualTax: Math.round(annualTax),
    monthlyTax: Math.round(monthlyTax),
    monthlyNet: Math.round(monthlyNet),
    effectivePct: Number(effectivePct.toFixed(1)),
  };
}

export function CalculatorsTool() {
  const [tab, setTab] = useState<CalcTab>('salary');

  // Salary Tax
  const [monthlySalary, setMonthlySalary] = useState<number>(125000);
  const salaryResult = useMemo(() => computePakistanSalaryTax(monthlySalary), [monthlySalary]);

  // Zakat
  const [cashBank, setCashBank] = useState<number>(250000);
  const [goldSilver, setGoldSilver] = useState<number>(400000);
  const [investments, setInvestments] = useState<number>(100000);
  const [liabilities, setLiabilities] = useState<number>(50000);
  const [nisabPkr, setNisabPkr] = useState<number>(180000);

  const zakatResult = useMemo(() => {
    const netWealth = Math.max(0, cashBank + goldSilver + investments - liabilities);
    const eligible = netWealth >= nisabPkr;
    const zakatDue = eligible ? Math.round(netWealth * 0.025) : 0;
    return { netWealth, eligible, zakatDue };
  }, [cashBank, goldSilver, investments, liabilities, nisabPkr]);

  // Age Calculator
  const [birthDate, setBirthDate] = useState<string>('1998-08-14');
  const ageResult = useMemo(() => {
    const dob = new Date(birthDate);
    const now = new Date();
    if (Number.isNaN(dob.getTime()) || dob > now) {
      return null;
    }
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.floor((now.getTime() - dob.getTime()) / (1000 * 60 * 60 * 24));
    const nextBday = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday < now) {
      nextBday.setFullYear(now.getFullYear() + 1);
    }
    const daysToNext = Math.ceil((nextBday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, daysToNext };
  }, [birthDate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
            Daily Finance &amp; Date Calculators
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Instant Pakistan Salary Tax (PKR), Zakat (2.5%), and exact Age calculations.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/70 rounded-lg self-start">
          {(
            [
              ['salary', 'Salary Tax (PKR)'],
              ['zakat', 'Zakat (2.5%)'],
              ['age', 'Exact Age'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                tab === key
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'salary' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="max-w-sm space-y-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Monthly Gross Salary (PKR)
            </label>
            <input
              type="number"
              min={0}
              step={1000}
              value={monthlySalary}
              onChange={(e) => setMonthlySalary(Math.max(0, Number(e.target.value) || 0))}
              className="w-full min-h-[42px] px-3 text-base font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Take-Home</p>
              <p className="font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400">
                PKR {salaryResult.monthlyNet.toLocaleString('en-PK')}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Income Tax</p>
              <p className="font-mono-num text-xl font-bold text-[#1E40AF] dark:text-sky-400">
                PKR {salaryResult.monthlyTax.toLocaleString('en-PK')}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Annual Tax</p>
              <p className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-100">
                PKR {salaryResult.annualTax.toLocaleString('en-PK')}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Effective Tax Rate</p>
              <p className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-100">
                {salaryResult.effectivePct}%
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'zakat' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Cash &amp; Bank (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={cashBank}
                onChange={(e) => setCashBank(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Gold &amp; Silver Value (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={goldSilver}
                onChange={(e) => setGoldSilver(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Business / Savings (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={investments}
                onChange={(e) => setInvestments(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Debts / Liabilities (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={liabilities}
                onChange={(e) => setLiabilities(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Nisab Threshold (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={nisabPkr}
                onChange={(e) => setNisabPkr(Math.max(0, Number(e.target.value) || 0))}
                className="w-full min-h-[40px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Net Zakatable Wealth</p>
              <p className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-100">
                PKR {zakatResult.netWealth.toLocaleString('en-PK')}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Nisab Status</p>
              <p className="text-base font-bold text-slate-900 dark:text-slate-100">
                {zakatResult.eligible ? 'Eligible (Above Nisab)' : 'Below Nisab Threshold'}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">Zakat Payable (2.5%)</p>
              <p className="font-mono-num text-xl font-bold text-emerald-700 dark:text-emerald-400">
                PKR {zakatResult.zakatDue.toLocaleString('en-PK')}
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === 'age' && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
          <div className="max-w-xs space-y-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Date of Birth
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full min-h-[42px] px-3 text-sm font-mono-num bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg"
            />
          </div>

          {ageResult ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Exact Age</p>
                <p className="font-mono-num text-lg font-bold text-slate-900 dark:text-slate-100">
                  {ageResult.years} yrs · {ageResult.months} mos · {ageResult.days} days
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Days Lived</p>
                <p className="font-mono-num text-xl font-bold text-[#1E40AF] dark:text-sky-400">
                  {ageResult.totalDays.toLocaleString()} days
                </p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Next Birthday In</p>
                <p className="font-mono-num text-xl font-bold text-slate-900 dark:text-slate-100">
                  {ageResult.daysToNext} days
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-red-600 dark:text-red-400">
              Please select a valid past birth date.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
