"use client";

import { useState } from "react";

const colleges = [
  {
    id: 1,
    name: "Northstar Institute of Technology",
    course: "B.Tech",
    state: "Karnataka",
    closingRank: 12000,
    annualFee: 180000,
  },
  {
    id: 2,
    name: "Western School of Engineering",
    course: "B.Tech",
    state: "Maharashtra",
    closingRank: 25000,
    annualFee: 145000,
  },
  {
    id: 3,
    name: "Capital Tech University",
    course: "B.Tech",
    state: "Delhi NCR",
    closingRank: 8500,
    annualFee: 220000,
  },
  {
    id: 4,
    name: "Deccan College of Engineering",
    course: "B.Tech",
    state: "Telangana",
    closingRank: 40000,
    annualFee: 110000,
  },
  {
    id: 5,
    name: "Summit School of Management",
    course: "MBA",
    state: "Maharashtra",
    closingRank: 18000,
    annualFee: 240000,
  },
  {
    id: 6,
    name: "Lakeside Business School",
    course: "MBA",
    state: "Karnataka",
    closingRank: 32000,
    annualFee: 175000,
  },
  {
    id: 7,
    name: "Capital Institute of Management",
    course: "MBA",
    state: "Delhi NCR",
    closingRank: 12000,
    annualFee: 210000,
  },
  {
    id: 8,
    name: "Eastern Business Academy",
    course: "MBA",
    state: "West Bengal",
    closingRank: 45000,
    annualFee: 130000,
  },
];

const states = [
  "Any",
  "Karnataka",
  "Maharashtra",
  "Delhi NCR",
  "Telangana",
  "West Bengal",
];

const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
};

const formatNumber = (value) => {
  return new Intl.NumberFormat("en-IN").format(value);
};

export default function Page() {
  const [course, setCourse] = useState("B.Tech");
  const [rank, setRank] = useState("");
  const [state, setState] = useState("Any");
  const [maxFee, setMaxFee] = useState("");
  const [results, setResults] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    const candidateRank = Number(rank);
    const candidateFee = Number(maxFee);

    if (!rank) {
      newErrors.rank = "Please enter your exam rank.";
    } else if (
      !Number.isInteger(candidateRank) ||
      candidateRank < 1 ||
      candidateRank > 100000
    ) {
      newErrors.rank = "Rank must be between 1 and 100,000.";
    }

    if (!maxFee) {
      newErrors.fee = "Please enter your maximum annual fee.";
    } else if (!Number.isFinite(candidateFee) || candidateFee <= 0) {
      newErrors.fee = "Please enter a valid annual fee.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setResults([]);
      setSubmitted(false);
      return;
    }

    const matches = colleges
      .filter((college) => {
        const courseMatches = college.course === course;
        const rankMatches = candidateRank <= college.closingRank;
        const stateMatches =
          state === "Any" || college.state === state;
        const feeMatches = college.annualFee <= candidateFee;

        return (
          courseMatches &&
          rankMatches &&
          stateMatches &&
          feeMatches
        );
      })
      .sort((a, b) => {
        if (a.closingRank !== b.closingRank) {
          return a.closingRank - b.closingRank;
        }

        return a.annualFee - b.annualFee;
      });

    setResults(matches);
    setSubmitted(true);
  };

  const handleReset = () => {
    setCourse("B.Tech");
    setRank("");
    setState("Any");
    setMaxFee("");
    setResults([]);
    setSubmitted(false);
    setErrors({});
  };

  return (
    <main className="min-h-screen bg-[#f6f8fb] text-slate-800">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <div className="flex items-center">
            <div className="mr-2 flex h-10 w-10 items-center justify-center rounded-full border-[4px] border-[#0a426a]">
              <div className="h-5 w-5 rounded-full border-[3px] border-[#ff8a00]" />
            </div>

            <div>
              <div className="text-[22px] font-extrabold leading-none text-[#0a426a]">
                admissions
                <span className="text-[#ff8a00]">hala</span>
              </div>

              <div className="mt-1 text-[8px] font-semibold text-[#ff8a00]">
                your future starts here
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <button className="text-sm font-medium text-[#123f63] hover:text-[#ff8a00]">
              Colleges
            </button>

            <button className="text-sm font-medium text-[#123f63] hover:text-[#ff8a00]">
              Courses
            </button>

            <button className="text-sm font-medium text-[#123f63] hover:text-[#ff8a00]">
              Exams
            </button>

            <button className="text-sm font-medium text-[#123f63] hover:text-[#ff8a00]">
              Updates
            </button>

            <button className="text-sm font-medium text-[#123f63] hover:text-[#ff8a00]">
              Tools
            </button>
          </nav>

          <button className="rounded-lg bg-[#ff8a00] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ed7d00]">
            Login / Register
          </button>
        </div>
      </header>

      <section className="bg-[#073b63]">
        <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 text-center lg:px-8">
          <div className="mx-auto mb-5 inline-flex rounded-full bg-[#ff8a00] px-4 py-2 text-xs font-bold text-white">
            Smart College Predictor
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            Find Your Right College
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100">
            Enter your course, exam rank, preferred state and
            maximum annual fee to find colleges you are likely
            eligible for.
          </p>

          <div className="mx-auto mt-10 max-w-5xl text-left">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white p-6 shadow-xl md:p-8"
            >
              <div className="mb-7">
                <h2 className="text-xl font-bold text-[#073b63]">
                  College Predictor
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Enter your details to see matching colleges.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="course"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Course
                  </label>

                  <select
                    id="course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium outline-none transition focus:border-[#ff8a00] focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="B.Tech">B.Tech</option>
                    <option value="MBA">MBA</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rank"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Exam Rank
                  </label>

                  <input
                    id="rank"
                    type="number"
                    min="1"
                    max="100000"
                    step="1"
                    value={rank}
                    onChange={(e) => {
                      setRank(e.target.value);

                      if (errors.rank) {
                        setErrors((prev) => ({
                          ...prev,
                          rank: "",
                        }));
                      }
                    }}
                    placeholder="Enter your rank"
                    className={`h-12 w-full rounded-lg border bg-white px-4 text-sm outline-none transition focus:ring-2 ${
                      errors.rank
                        ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                        : "border-slate-300 focus:border-[#ff8a00] focus:ring-orange-100"
                    }`}
                  />

                  {errors.rank ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.rank}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-xs text-slate-400">
                      Rank should be between 1 and 100,000
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="state"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Preferred State
                  </label>

                  <select
                    id="state"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="h-12 w-full rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium outline-none transition focus:border-[#ff8a00] focus:ring-2 focus:ring-orange-100"
                  >
                    {states.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="fee"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Maximum Annual Fee
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">
                      ₹
                    </span>

                    <input
                      id="fee"
                      type="number"
                      min="1"
                      step="1"
                      value={maxFee}
                      onChange={(e) => {
                        setMaxFee(e.target.value);

                        if (errors.fee) {
                          setErrors((prev) => ({
                            ...prev,
                            fee: "",
                          }));
                        }
                      }}
                      placeholder="e.g. 200000"
                      className={`h-12 w-full rounded-lg border bg-white pl-9 pr-4 text-sm outline-none transition focus:ring-2 ${
                        errors.fee
                          ? "border-red-400 focus:border-red-400 focus:ring-red-100"
                          : "border-slate-300 focus:border-[#ff8a00] focus:ring-orange-100"
                      }`}
                    />
                  </div>

                  {errors.fee ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fee}
                    </p>
                  ) : (
                    <p className="mt-1.5 text-xs text-slate-400">
                      Enter maximum amount in INR
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Reset
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#ff8a00] px-8 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#ed7d00]"
                >
                  Find Colleges
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        {!submitted && (
          <div className="py-10 text-center">
            <h2 className="text-2xl font-bold text-[#073b63]">
              Find colleges matching your profile
            </h2>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Enter your details above and click
              <span className="font-semibold text-[#073b63]">
                {" "}
                Find Colleges
              </span>
              {" "}
              to see your matches.
            </p>
          </div>
        )}

        {submitted && results.length === 0 && (
          <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-50 text-xl font-bold text-[#ff8a00]">
              !
            </div>

            <h2 className="mt-4 text-xl font-bold text-[#073b63]">
              No matching colleges found
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              No college matches all your selected criteria.
              Try increasing your maximum annual fee or changing
              your preferred state.
            </p>

            <button
              onClick={() => {
                setSubmitted(false);
                setResults([]);
              }}
              className="mt-5 rounded-lg bg-[#ff8a00] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ed7d00]"
            >
              Modify Search
            </button>
          </div>
        )}

        {submitted && results.length > 0 && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#ff8a00]">
                  College Predictor
                </p>

                <h2 className="mt-1 text-2xl font-bold text-[#073b63]">
                  Matching Colleges
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {results.length}{" "}
                  {results.length === 1
                    ? "college matches"
                    : "colleges match"}{" "}
                  your preferences.
                </p>
              </div>

              <div className="rounded-lg bg-[#073b63] px-4 py-2.5 text-sm font-semibold text-white">
                {course} • Rank {formatNumber(Number(rank))}
              </div>
            </div>

            <div className="space-y-3">
              {results.map((college, index) => (
                <article
                  key={college.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#ff8a00] hover:shadow-md"
                >
                  <div className="flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#073b63] text-lg font-bold text-white">
                      {index + 1}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-[#073b63]">
                        {college.name}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                        <span>
                          Course:{" "}
                          <strong className="text-slate-700">
                            {college.course}
                          </strong>
                        </span>

                        <span>
                          State:{" "}
                          <strong className="text-slate-700">
                            {college.state}
                          </strong>
                        </span>

                        <span>
                          Closing Rank:{" "}
                          <strong className="text-slate-700">
                            {formatNumber(college.closingRank)}
                          </strong>
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Annual Fee
                      </p>

                      <p className="mt-1 text-xl font-bold text-[#073b63]">
                        {formatCurrency(college.annualFee)}
                      </p>

                      <p className="mt-1 text-xs font-semibold text-green-600">
                        Within your budget
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold text-[#073b63]">
                Your search criteria
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  Course: {course}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  Rank: {formatNumber(Number(rank))}
                </span>

                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                  State: {state}
                </span>

                <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#e97800]">
                  Max Fee: {formatCurrency(Number(maxFee))}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 sm:flex-row lg:px-8">
          <div className="text-sm font-bold text-[#073b63]">
            admissions
            <span className="text-[#ff8a00]">hala</span>
          </div>

          <p className="text-xs text-slate-400">
            Mini College Predictor
          </p>
        </div>
      </footer>
    </main>
  );
}