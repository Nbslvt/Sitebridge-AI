import { useState, type FormEvent } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import type { LegalDocType } from '../data/siteContent';

const EXPECTED_SHA256 =
  '94bc5dea487f83e44d8d6cdd5d55d16674a718b56f64fb2b8a0c148661bec22c';

const SESSION_KEY = 'sitebridge_gate_unlocked_v1';

export function isGateUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function markGateUnlocked(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

async function sha256Hex(input: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Pure-JS SHA-256 fallback for non-HTTPS local preview contexts
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
    0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
    0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
    0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
    0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
    0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
    0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
    0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
    0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const bytes = Array.from(new TextEncoder().encode(input));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i -= 1) {
    bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
  }
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));
  for (let offset = 0; offset < bytes.length; offset += 64) {
    const W = new Array<number>(64);
    for (let t = 0; t < 16; t += 1) {
      W[t] =
        (bytes[offset + t * 4] << 24) |
        (bytes[offset + t * 4 + 1] << 16) |
        (bytes[offset + t * 4 + 2] << 8) |
        bytes[offset + t * 4 + 3];
    }
    for (let t = 16; t < 64; t += 1) {
      const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
      const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t += 1) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }
  return H.map((v) => v.toString(16).padStart(8, '0')).join('');
}

interface PasswordGateProps {
  onUnlock: () => void;
  onOpenLegal: (type: LegalDocType) => void;
}

export function PasswordGate({ onUnlock, onOpenLegal }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    setChecking(true);

    try {
      const digest = await sha256Hex(password.trim());
      if (digest === EXPECTED_SHA256) {
        markGateUnlocked();
        onUnlock();
      } else {
        setErrorMsg('Falsches Passwort. Bitte versuchen Sie es erneut.');
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-eng-slate flex flex-col justify-between px-4 py-8">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-md rounded-xl bg-white border border-eng-border p-6 sm:p-8 space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-eng-navy flex items-center justify-center border border-eng-border shrink-0">
              <svg className="w-5 h-5" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M13 8H8.5C6.8 8 5.5 9.3 5.5 11C5.5 12.7 6.8 14 8.5 14H11.5C13.2 14 14.5 15.3 14.5 17C14.5 18.7 13.2 20 11.5 20H5.5"
                  stroke="#009EE3"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path d="M17.5 23L20.5 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <path
                  d="M21 8H24.5C26.2 8 27.5 9.2 27.5 10.8C27.5 12.2 26.5 13.3 25.1 13.6C26.7 13.9 27.8 15.1 27.8 16.7C27.8 18.5 26.4 20 24.5 20H21V8Z"
                  stroke="#0066FF"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <div className="font-extrabold tracking-tight text-eng-navy text-lg leading-tight">
                SiteBridge <span className="text-eng-blue">AI</span>
              </div>
              <div className="font-mono text-[11px] text-eng-muted">
                Embedded Intelligence · Zugangsschutz
              </div>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-eng-border pt-5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-eng-blue">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Geschützter Bereich</span>
            </div>
            <h1 className="text-xl font-bold text-eng-navy">
              Passwort eingeben
            </h1>
            <p className="text-sm text-eng-muted leading-relaxed">
              Bitte geben Sie das Zugangspasswort ein, um die Seite zu öffnen.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="gatePassword" className="block text-xs font-semibold text-eng-navy mb-1.5">
                Zugangspasswort
              </label>
              <div className="relative">
                <input
                  id="gatePassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Passwort eingeben"
                  className="w-full pl-3.5 pr-10 py-2.5 rounded-lg border border-eng-border text-sm text-eng-ink focus:outline-none focus:border-eng-blue"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Passwort verbergen' : 'Passwort anzeigen'}
                  className="absolute inset-y-0 right-0 px-3 flex items-center text-eng-muted hover:text-eng-navy"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={checking}
              className="w-full py-2.5 px-4 rounded-lg bg-eng-blue hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm transition-colors"
            >
              {checking ? 'Prüfe Zugang...' : 'Zugang freischalten'}
            </button>
          </form>
        </div>
      </div>

      {/* Legal links reachable even on locked gate (§ 5 DDG) */}
      <footer className="max-w-md w-full mx-auto pt-6 flex items-center justify-center gap-5 text-xs text-eng-muted">
        <button
          type="button"
          onClick={() => onOpenLegal('impressum')}
          className="hover:text-eng-blue transition-colors"
        >
          Impressum
        </button>
        <button
          type="button"
          onClick={() => onOpenLegal('datenschutz')}
          className="hover:text-eng-blue transition-colors"
        >
          Datenschutz
        </button>
        <button
          type="button"
          onClick={() => onOpenLegal('cookies')}
          className="hover:text-eng-blue transition-colors"
        >
          Cookies
        </button>
      </footer>
    </div>
  );
}
