import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../lib/useReducedMotion';
import { useMediaQuery } from '../../lib/useMediaQuery';

const HeroScene = lazy(() => import('./HeroScene'));

/** Catches WebGL context/runtime failures and swaps in the static composition. */
class SceneBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Detects real WebGL availability before attempting to mount the canvas. */
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/** Static composition used when WebGL is unavailable or motion is reduced. */
export function HeroFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-ink-950" />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(70% 60% at 68% 28%, rgba(200,30,41,0.20), transparent 62%), radial-gradient(60% 55% at 22% 72%, rgba(244,241,234,0.10), transparent 60%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#F4F1EA" strokeOpacity="0.18" fill="none">
          <rect x="120" y="250" width="64" height="380" />
          <rect x="230" y="120" width="52" height="520" />
          <rect x="700" y="210" width="58" height="420" />
          <rect x="820" y="300" width="44" height="330" />
        </g>
        <g fill="#C81E29">
          <rect x="480" y="420" width="58" height="210" opacity="0.85" />
          <rect x="300" y="590" width="88" height="22" opacity="0.9" />
        </g>
        <line x1="0" y1="630" x2="1200" y2="630" stroke="#F4F1EA" strokeOpacity="0.12" />
      </svg>
    </div>
  );
}

export function HeroVisual() {
  const reduced = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [canRender, setCanRender] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    if (!supportsWebGL()) return;
    setCanRender(true);
  }, [reduced]);

  if (reduced || !canRender || failed) {
    return <HeroFallback />;
  }

  return (
    <div className="absolute inset-0">
      <SceneBoundary onFail={() => setFailed(true)}>
        <Suspense fallback={<HeroFallback />}>
          <HeroScene quality={isMobile ? 'low' : 'high'} />
        </Suspense>
      </SceneBoundary>
    </div>
  );
}
