/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef} from 'react';

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const focusGame = () => {
      iframeRef.current?.contentWindow?.focus();
    };
    focusGame();
    window.addEventListener('focus', focusGame);
    return () => window.removeEventListener('focus', focusGame);
  }, []);

  return (
    <main className="fixed inset-0 h-screen w-screen overflow-hidden bg-[#0e1017]">
      <iframe
        ref={iframeRef}
        src="/bad-game.html"
        title="BAD GAME"
        allow="autoplay"
        onLoad={() => iframeRef.current?.contentWindow?.focus()}
        className="h-full w-full border-0 block"
      />
    </main>
  );
}
