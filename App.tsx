import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Eye, Landmark, LogOut, ShieldCheck, Wallet } from "lucide-react";

type View = "login" | "dashboard" | "transfer";
const INITIAL_BALANCE = 50000;
const VALID_USER = "manoj";
const VALID_PASS = "pass123";
const VALID_OTP = "123456";

function formatINR(value: number) {
  return value.toLocaleString("en-IN");
}

export default function App() {
  const [view, setView] = useState<View>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [balanceMsg, setBalanceMsg] = useState("");
  const [fromAccount, setFromAccount] = useState("50100234567890");
  const [toAccount, setToAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState("");
  const [transferError, setTransferError] = useState("");
  const [transferSuccess, setTransferSuccess] = useState("");

  useEffect(() => {
    document.title = "IDFC Demo Bank - QA Practice Site";
  }, []);

  function handleLogin() {
    if (!username.trim() || !password) {
      setErrorMsg("Fields cannot be empty");
      return;
    }
    if (username !== VALID_USER || password !== VALID_PASS) {
      setErrorMsg("Invalid username or password");
      return;
    }
    setErrorMsg("");
    setBalanceMsg("");
    setView("dashboard");
  }

  function handleLogout() {
    setView("login");
    setUsername("");
    setPassword("");
    setErrorMsg("");
    setBalanceMsg("");
    setTransferError("");
    setTransferSuccess("");
  }

  function openTransfer() {
    setTransferError("");
    setTransferSuccess("");
    setBalanceMsg("");
    setView("transfer");
  }

  function handleTransfer() {
    const numericAmount = Number(amount);
    if (!amount.trim() || numericAmount === 0 || Number.isNaN(numericAmount) || numericAmount < 0) {
      setTransferError("Amount must be greater than 0");
      setTransferSuccess("");
      return;
    }
    if (numericAmount > balance) {
      setTransferError("Insufficient Balance");
      setTransferSuccess("");
      return;
    }
    if (otp !== VALID_OTP) {
      setTransferError("Invalid OTP");
      setTransferSuccess("");
      return;
    }
    const nextBalance = balance - numericAmount;
    setBalance(nextBalance);
    setTransferError("");
    setTransferSuccess(`Transfer Successful! ₹${numericAmount} transferred to ${toAccount}`);
  }

  const shellStyle = { boxSizing: "border-box" as const, paddingTop: "var(--safe-area-inset-top)" };

  return (
    <div data-safe-area-inset-root style={shellStyle} className="min-h-screen bg-[var(--background)] text-[var(--ink)]">
      <header className="bg-[var(--surface)] border-b border-[var(--line)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-11 w-11 shrink-0 rounded-xl bg-[var(--primary)] text-white grid place-items-center font-extrabold text-lg">ID</div>
            <div className="min-w-0">
              <p className="font-extrabold leading-none text-[clamp(1.15rem,3vw,1.5rem)] [overflow-wrap:anywhere]">IDFC Demo Bank</p>
              <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">QA Practice Site &nbsp;•&nbsp; Selenium Automation</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted)]">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
            <span>Demo environment — no real money</span>
          </div>
        </div>
        <div className="h-1 bg-[var(--accent)]" />
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-5 sm:py-8">
        {view === "login" && (
          <section aria-labelledby="login-title" className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr] items-start">
            <div className="pt-1 sm:pt-5">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--primary)]">Welcome back</p>
              <h1 id="login-title" className="mt-3 font-extrabold leading-[0.98] text-[clamp(2.2rem,7vw,4rem)] [overflow-wrap:anywhere]">Banking,<br />made simple<br />for testing.</h1>
              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--muted)]">Sign in to explore a clean dashboard and a complete fund-transfer flow. Every control uses a stable locator for reliable automation practice.</p>
              <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
                {[
                  { icon: Building2, label: "Login" },
                  { icon: Wallet, label: "Dashboard" },
                  { icon: ArrowRight, label: "Transfer" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-center">
                    <Icon className="mx-auto h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                    <p className="mt-2 text-xs sm:text-sm font-bold">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_18px_45px_rgba(11,61,145,0.10)] overflow-hidden">
              <div className="bg-[var(--primary)] px-5 sm:px-6 py-5 text-white">
                <div className="flex items-center gap-2"><Landmark className="h-5 w-5" aria-hidden="true" /><h2 className="font-bold text-lg">IDFC Demo Bank</h2></div>
                <p className="text-sm text-white/80 mt-1">Secure login for practice</p>
              </div>
              <div className="p-5 sm:p-6">
                <label htmlFor="username" className="block text-sm font-bold">Username</label>
                <input id="username" className="field mt-2" type="text" autoComplete="username" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} />
                <label htmlFor="password" className="mt-4 block text-sm font-bold">Password</label>
                <input id="password" className="field mt-2" type="password" autoComplete="current-password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
                {errorMsg && <p id="errorMsg" role="alert" className="mt-4 rounded-lg bg-[var(--error-bg)] px-3 py-3 text-sm font-semibold text-[var(--error)] [overflow-wrap:anywhere]">{errorMsg}</p>}
                <button id="loginBtn" type="button" onClick={handleLogin} className="mt-5 w-full rounded-lg bg-[var(--primary)] px-4 py-3.5 font-bold text-white hover:bg-[var(--primary-strong)]">Login</button>
                <div className="mt-5 rounded-xl bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed">
                  <p className="font-bold">Demo Login: manoj / pass123, OTP: 123456</p>
                  <p className="mt-1 text-[var(--muted)]">Use these credentials to explore the dashboard and transfer flow.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === "dashboard" && (
          <section aria-labelledby="dashboard-title">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p id="welcomeMsg" className="text-sm font-bold text-[var(--primary)]">Welcome Manoj</p>
                <h1 id="dashboard-title" className="mt-1 font-extrabold text-[clamp(1.8rem,5vw,2.8rem)] leading-tight">Dashboard</h1>
              </div>
              <button type="button" onClick={handleLogout} className="inline-flex items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"><LogOut className="h-4 w-4" aria-hidden="true" /> Logout</button>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl bg-[var(--primary)] p-5 sm:p-7 text-white">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white/80">Primary Savings Account</p>
                  <span className="mono text-xs">•••• 7890</span>
                </div>
                <p id="balance" className="mt-5 text-[clamp(1.7rem,6vw,2.8rem)] font-extrabold leading-none [overflow-wrap:anywhere]">Balance: ₹{formatINR(balance)}</p>
                <p className="mt-3 text-sm text-white/80">Account holder: Manoj</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button id="transferBtn" type="button" onClick={openTransfer} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[var(--primary)]">Fund Transfer <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                  <button id="balanceBtn" type="button" onClick={() => setBalanceMsg(`Your balance is ₹${formatINR(balance)}`)} className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm font-bold text-white"><Eye className="h-4 w-4" aria-hidden="true" /> Check Balance</button>
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
                <h2 className="font-bold text-lg">Quick actions</h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">Check the current balance or move to the transfer screen.</p>
                {balanceMsg && <p id="balanceMsg" role="status" className="mt-4 rounded-lg bg-[var(--success-bg)] px-3 py-3 text-sm font-semibold text-[var(--success)] [overflow-wrap:anywhere]">{balanceMsg}</p>}
                <div className="mt-4 border-t border-[var(--line)] pt-4 text-sm">
                  <div className="flex justify-between py-1.5"><span className="text-[var(--muted)]">Account type</span><strong>Savings</strong></div>
                  <div className="flex justify-between py-1.5"><span className="text-[var(--muted)]">Available balance</span><strong className="mono">₹{formatINR(balance)}</strong></div>
                  <div className="flex justify-between py-1.5"><span className="text-[var(--muted)]">Demo OTP</span><strong className="mono">123456</strong></div>
                </div>
              </div>
            </div>
          </section>
        )}

        {view === "transfer" && (
          <section aria-labelledby="transfer-title" className="mx-auto max-w-3xl">
            <button type="button" onClick={() => setView("dashboard")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--primary)]"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Dashboard</button>
            <div className="mt-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
              <div className="border-b border-[var(--line)] px-5 sm:px-7 py-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Available balance: ₹{formatINR(balance)}</p>
                <h1 id="transfer-title" className="mt-1 font-extrabold text-[clamp(1.7rem,5vw,2.4rem)]">Fund Transfer</h1>
              </div>
              <div className="p-5 sm:p-7">
                <label htmlFor="fromAccount" className="block text-sm font-bold">From Account</label>
                <input id="fromAccount" className="field mono mt-2" type="text" value={fromAccount} onChange={(e) => setFromAccount(e.target.value)} />
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="toAccount" className="block text-sm font-bold">To Account</label>
                    <input id="toAccount" className="field mono mt-2" type="text" inputMode="numeric" placeholder="Enter destination account" value={toAccount} onChange={(e) => setToAccount(e.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="amount" className="block text-sm font-bold">Amount</label>
                    <input id="amount" className="field mono mt-2" type="number" min="0" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
                  </div>
                </div>
                <label htmlFor="otp" className="mt-4 block text-sm font-bold">OTP</label>
                <input id="otp" className="field mono mt-2" type="text" inputMode="numeric" placeholder="Enter 6-digit OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                {transferError && <p id="transferError" role="alert" className="mt-4 rounded-lg bg-[var(--error-bg)] px-3 py-3 text-sm font-semibold text-[var(--error)] [overflow-wrap:anywhere]">{transferError}</p>}
                {transferSuccess && <p id="transferSuccess" role="status" className="mt-4 rounded-lg bg-[var(--success-bg)] px-3 py-3 text-sm font-semibold text-[var(--success)] [overflow-wrap:anywhere]">{transferSuccess}</p>}
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <button id="transferSubmitBtn" type="button" onClick={handleTransfer} className="flex-1 rounded-lg bg-[var(--primary)] px-5 py-3.5 font-bold text-white hover:bg-[var(--primary-strong)]">Transfer</button>
                  <button type="button" onClick={() => setView("dashboard")} className="rounded-lg border border-[var(--line)] px-5 py-3.5 font-bold">Cancel</button>
                </div>
                <p className="mt-4 rounded-lg bg-[var(--warning-bg)] px-3 py-2.5 text-xs leading-relaxed text-[var(--muted)]">Demo credentials: manoj / pass123 · Demo OTP: 123456</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs sm:text-sm text-[var(--muted)]">
          <span>Built for Selenium Automation Demo by R Manoj Kumar</span>
          <span>IDFC Demo Bank • QA Practice Site</span>
        </div>
      </footer>
    </div>
  );
}
