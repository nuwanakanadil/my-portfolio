import { useMemo, useState, type SubmitEvent } from 'react';
import { Play, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';

type Point = { x: number; y: number };

const INITIAL_ARRAY = [68, 24, 92, 45, 16, 79, 53, 35, 86, 41, 62, 29];
const INITIAL_POINTS: Point[] = [
  { x: 1, y: 2.1 },
  { x: 2, y: 3.8 },
  { x: 3, y: 5.2 },
  { x: 4, y: 7.4 },
  { x: 5, y: 8.6 },
  { x: 6, y: 10.5 },
  { x: 7, y: 12.1 },
];

function computeOLS(points: Point[]) {
  const n = points.length;
  if (n < 2) return { slope: 0, intercept: 0, r2: 0 };
  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;
  let num = 0;
  let den = 0;
  for (const p of points) {
    num += (p.x - meanX) * (p.y - meanY);
    den += (p.x - meanX) ** 2;
  }
  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;
  const ssTot = points.reduce((s, p) => s + (p.y - meanY) ** 2, 0);
  const ssRes = points.reduce((s, p) => s + (p.y - (slope * p.x + intercept)) ** 2, 0);
  const r2 = ssTot === 0 ? 1 : Math.max(0, 1 - ssRes / ssTot);
  return { slope, intercept, r2 };
}

const TERMINAL_COMMANDS: Record<string, string> = {
  help: 'Available commands: help, about, experience, skills, projects, github, resume, contact, clear',
  about: 'Nuwanaka Nadil — Fourth-year BSc (Hons) Software Engineering Undergraduate at SLIIT & Full-Stack Developer (Gampaha, Sri Lanka).',
  experience: 'Software Engineering Intern (Full Stack) at AshkaNet IT Solutions (Private) Limited (Feb 2026 – Jan 2027) — Laravel, Vue.js, PHP, JavaScript, MySQL.',
  skills: 'Languages: Java, JS, TS, PHP, Python, Kotlin, SQL | Frontend: React, Next.js, Vue.js, Angular | Backend: Laravel, Django, Spring Boot, Node.js, Express.js, Nest.js, FastAPI | DB: MySQL, MongoDB',
  projects: 'Featured: ReWear, MediConnect, Filey, MealMatrix, Wellness Pro, Kivrenza Flow, TripVista, BitMaster -> Visit /projects',
  github: 'Public GitHub: https://github.com/nuwanakanadil',
  resume: 'Recruiter-friendly print-ready résumé available at /resume',
  contact: 'Reach out via /contact, email nuwanakanadil123@gmail.com, or phone 071 912 5323',
};

export function EngineeringLab() {
  // 1. Sorting Visualizer state
  const [bars, setBars] = useState<number[]>(INITIAL_ARRAY);
  const [algorithm, setAlgorithm] = useState<'bubble' | 'insertion'>('bubble');
  const [sorting, setSorting] = useState(false);
  const [stats, setStats] = useState({ comparisons: 0, swaps: 0 });

  // 2. Regression Explorer state
  const [points, setPoints] = useState<Point[]>(INITIAL_POINTS);
  const [newX, setNewX] = useState('8');
  const [newY, setNewY] = useState('13.4');

  // 3. Simulated Terminal state
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; out: string }>>([
    { cmd: 'help', out: TERMINAL_COMMANDS.help },
  ]);

  const ols = useMemo(() => computeOLS(points), [points]);

  const runSort = async () => {
    if (sorting) return;
    setSorting(true);
    const arr = [...bars];
    let comparisons = 0;
    let swaps = 0;

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    if (algorithm === 'bubble') {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          comparisons++;
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swaps++;
            setBars([...arr]);
            setStats({ comparisons, swaps });
            await sleep(45);
          }
        }
      }
    } else {
      for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          comparisons++;
          arr[j + 1] = arr[j];
          swaps++;
          j--;
          setBars([...arr]);
          setStats({ comparisons, swaps });
          await sleep(45);
        }
        arr[j + 1] = key;
        setBars([...arr]);
      }
    }

    setStats({ comparisons, swaps });
    setSorting(false);
  };

  const resetSort = () => {
    if (sorting) return;
    setBars(INITIAL_ARRAY);
    setStats({ comparisons: 0, swaps: 0 });
  };

  const addPoint = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const x = Number(newX);
    const y = Number(newY);
    if (Number.isFinite(x) && Number.isFinite(y) && x >= 0 && x <= 10 && y >= 0 && y <= 18) {
      setPoints((prev) => [...prev.slice(-14), { x, y }]);
    }
  };

  const runTerminal = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cmd = cmdInput.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }
    const out =
      TERMINAL_COMMANDS[cmd] ??
      `Unknown command "${cmd}". Type "help" to list allowlisted safe commands.`;
    setHistory((prev) => [...prev.slice(-8), { cmd, out }]);
    setCmdInput('');
  };

  return (
    <div className="space-y-8">
      {/* Demo 1: Sorting Visualizer */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-accent">Experiment 01 · Algorithms (Synthetic Data)</p>
            <h2 className="mt-1 font-display text-xl font-bold text-ink">Sorting Algorithm Visualizer</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as 'bubble' | 'insertion')}
              aria-label="Choose sorting algorithm"
              className="rounded-lg border border-border-subtle bg-bg px-3 py-1.5 text-xs text-ink"
            >
              <option value="bubble">Bubble Sort</option>
              <option value="insertion">Insertion Sort</option>
            </select>
            <button
              type="button"
              onClick={runSort}
              disabled={sorting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-neutral-950 disabled:opacity-60"
            >
              <Play className="h-3.5 w-3.5" /> {sorting ? 'Sorting...' : 'Run'}
            </button>
            <button
              type="button"
              onClick={resetSort}
              disabled={sorting}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-bg px-3 py-1.5 text-xs text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <div className="mt-6 flex h-44 items-end gap-2 rounded-xl border border-border-subtle bg-bg p-4">
          {bars.map((val, idx) => (
            <div key={idx} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-t-md bg-accent/80 transition-all duration-150"
                style={{ height: `${Math.round((val / 100) * 120)}px` }}
              />
              <span className="font-mono text-[10px] text-ink-muted">{val}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 font-mono text-xs text-ink-muted">
          Comparisons: <strong className="text-ink">{stats.comparisons}</strong> · Swaps: <strong className="text-ink">{stats.swaps}</strong>
        </p>
      </section>

      {/* Demo 2: Synthetic Linear Regression Explorer */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <p className="font-mono text-xs text-accent-secondary">Experiment 02 · Applied Math (Deterministic Synthetic Dataset)</p>
        <h2 className="mt-1 font-display text-xl font-bold text-ink">Ordinary Least Squares (OLS) Linear Regression</h2>
        <p className="mt-1 text-xs text-ink-muted">
          Add synthetic (x, y) points below to observe live slope, intercept, and coefficient of determination (R²) updates.
        </p>

        <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-xl border border-border-subtle bg-bg p-4">
            <svg viewBox="0 0 360 200" className="w-full" role="img" aria-label="Linear regression scatter plot">
              <line x1="30" y1="175" x2="340" y2="175" stroke="currentColor" strokeOpacity="0.25" />
              <line x1="30" y1="15" x2="30" y2="175" stroke="currentColor" strokeOpacity="0.25" />
              <line
                x1={30}
                y1={175 - Math.max(0, Math.min(18, ols.intercept)) * 8.5}
                x2={330}
                y2={175 - Math.max(0, Math.min(18, ols.slope * 10 + ols.intercept)) * 8.5}
                stroke="#FF6B00"
                strokeWidth="2.5"
              />
              {points.map((p, idx) => (
                <circle
                  key={idx}
                  cx={30 + p.x * 30}
                  cy={175 - p.y * 8.5}
                  r="4.5"
                  fill="#FB923C"
                />
              ))}
            </svg>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-border-subtle bg-bg p-3">
                <p className="font-mono text-[10px] text-ink-muted">Slope (m)</p>
                <p className="mt-1 font-mono text-sm font-bold text-ink">{ols.slope.toFixed(3)}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-bg p-3">
                <p className="font-mono text-[10px] text-ink-muted">Intercept (b)</p>
                <p className="mt-1 font-mono text-sm font-bold text-ink">{ols.intercept.toFixed(3)}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-bg p-3">
                <p className="font-mono text-[10px] text-ink-muted">R² Fit</p>
                <p className="mt-1 font-mono text-sm font-bold text-accent">{ols.r2.toFixed(4)}</p>
              </div>
            </div>

            <form onSubmit={addPoint} className="flex flex-wrap items-end gap-2">
              <label className="flex-1 text-xs text-ink-muted">
                X (0–10)
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={newX}
                  onChange={(e) => setNewX(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-subtle bg-bg px-2.5 py-1.5 text-sm text-ink"
                />
              </label>
              <label className="flex-1 text-xs text-ink-muted">
                Y (0–18)
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="18"
                  value={newY}
                  onChange={(e) => setNewY(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border-subtle bg-bg px-2.5 py-1.5 text-sm text-ink"
                />
              </label>
              <button type="submit" className="rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-neutral-950">
                Add Point
              </button>
              <button
                type="button"
                onClick={() => setPoints(INITIAL_POINTS)}
                className="rounded-lg border border-border-subtle bg-bg px-3 py-2 text-xs text-ink"
              >
                Reset
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Demo 3: Safe Simulated Developer Terminal */}
      <section className="rounded-2xl border border-border-subtle bg-surface p-6">
        <div className="flex items-center gap-2">
          <TerminalIcon className="h-4 w-4 text-accent" />
          <h2 className="font-display text-xl font-bold text-ink">Simulated Developer Terminal</h2>
        </div>
        <p className="mt-1 text-xs text-ink-muted">
          Client-side allowlisted simulation only (no shell or filesystem access). Try typing <code className="font-mono text-ink">about</code>, <code className="font-mono text-ink">skills</code>, or <code className="font-mono text-ink">projects</code>.
        </p>

        <div className="mt-4 rounded-xl border border-border-subtle bg-black p-4 font-mono text-xs text-neutral-200">
          <div className="space-y-2.5">
            {history.map((h, i) => (
              <div key={i}>
                <p className="text-orange-400">$ {h.cmd}</p>
                <p className="mt-0.5 text-neutral-300">{h.out}</p>
              </div>
            ))}
          </div>
          <form onSubmit={runTerminal} className="mt-3 flex items-center gap-2 border-t border-neutral-800 pt-3">
            <span className="text-orange-400">nuwanaka@lab:~$</span>
            <input
              type="text"
              value={cmdInput}
              onChange={(e) => setCmdInput(e.target.value)}
              placeholder="Type help..."
              aria-label="Simulated terminal command"
              className="w-full bg-transparent text-neutral-100 placeholder:text-neutral-500 focus:outline-none"
            />
          </form>
        </div>
      </section>
    </div>
  );
}
