import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';

const R3FCanvas = lazy(() =>
  import('@react-three/fiber').then((mod) => ({ default: mod.Canvas }))
);

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function detectWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Mounts a Three.js <Canvas> only when visible (or eager=true for hero),
 * preventing WebGL context exhaustion and safely falling back when WebGL fails.
 */
export default function LazyCanvas({
  children,
  fallback = null,
  eager = false,
  camera = { position: [0, 0.3, 6.2], fov: 36 },
  className = 'h-full w-full',
  dpr = [1, 1.75],
  rootMargin = '220px 0px',
}) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(eager);
  const [canWebGL, setCanWebGL] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setCanWebGL(detectWebGL());
  }, []);

  useEffect(() => {
    if (eager) return;
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { rootMargin, threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, rootMargin]);

  const shouldRenderCanvas = inView && canWebGL && !contextLost;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {shouldRenderCanvas ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            <R3FCanvas
              shadows="percentage"
              dpr={dpr}
              camera={camera}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                const onLost = (e) => {
                  e.preventDefault();
                  setContextLost(true);
                };
                canvas.addEventListener('webglcontextlost', onLost, false);
              }}
              style={{ background: 'transparent' }}
            >
              {children}
            </R3FCanvas>
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
