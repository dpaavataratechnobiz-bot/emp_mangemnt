import { Link } from "react-router-dom";


const Home = () => {
  return (
    <main className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-10 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <section className="space-y-7">
            <span className="inline-flex rounded-full bg-indigo-500/20 px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.24em] text-indigo-200">
              Finance control reinvented
            </span>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Run payroll, expenses and teams from one secure analytics
                workspace.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Build a safer workflow with token-based login, Firestore-backed
                data and real-time charts for salary, expenses, and user
                activity.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                Get started
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                  Secure login
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  Token auth
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                  Realtime data
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  Firestore sync
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
                  Insights
                </p>
                <p className="mt-3 text-xl font-semibold text-white">
                  Salary / expense charts
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40">
            <div className="space-y-5">
              <div className="rounded-3xl bg-slate-950/70 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-indigo-300">
                  What you can do
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  Manage every finance flow in one place
                </h2>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-slate-900/70 p-5">
                  <p className="text-sm font-medium text-slate-300">
                    Fast access
                  </p>
                  <p className="mt-2 text-base text-slate-400">
                    Jump straight into private reports and payroll control from
                    the dashboard.
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900/70 p-5">
                  <p className="text-sm font-medium text-slate-300">
                    Clear billing
                  </p>
                  <p className="mt-2 text-base text-slate-400">
                    Track spend and salaries with concise totals and color-coded
                    charts.
                  </p>
                </div>
                <div className="rounded-3xl bg-slate-900/70 p-5">
                  <p className="text-sm font-medium text-slate-300">
                    Team overview
                  </p>
                  <p className="mt-2 text-base text-slate-400">
                    See users, roles and financial summaries without leaving the
                    home page.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              Finance snapshot
            </p>
            <div className="mt-4 space-y-2">
              <div className="text-3xl font-semibold text-white">
                Salary, expenses, user management
              </div>
              <p className="text-sm text-slate-400">
                A single system for secure data, private routing and analytics.
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              Built for teams
            </p>
            <div className="mt-4 text-3xl font-semibold text-white">
              Secure access
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Protected pages like dashboard, salary, expenses and users make it
              easy to separate public and private views.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              Ready to launch
            </p>
            <div className="mt-4 text-3xl font-semibold text-white">
              Easy setup
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Use the login flow to authenticate and start reviewing your
              dashboard right away.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
