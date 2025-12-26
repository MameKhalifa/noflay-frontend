import React from 'react';

const NoflayTextAnimation: React.FC = () => {
  return (
    <>
      <style>{`
        .noflay-card {
          --bg-color: transparent;
          background-color: var(--bg-color);
          display: inline-flex;
        }
        
        .noflay-text-loader {
          font-family: inherit;
          font-weight: 700;
          font-size: inherit;
          box-sizing: content-box;
          height: 1.2em;
          display: inline-flex;
          align-items: center;
        }

        .noflay-words {
          overflow: hidden;
          position: relative;
          height: 1.2em;
        }
        
        .noflay-words::after {
          content: "";
          position: absolute;
          inset: 0;
          background: transparent;
          z-index: 20;
          pointer-events: none;
        }

        .noflay-word {
          display: block;
          height: 1.2em;
          line-height: 1.2em;
          padding-left: 0.2em;
          background: linear-gradient(to right, #0891b2, #2563eb, #155e75);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: noflayWordSpin 4s infinite;
        }

        @keyframes noflayWordSpin {
          0%, 45% {
            transform: translateY(0%);
          }
          50%, 95% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(-200%);
          }
        }
      `}</style>
      <div className="noflay-card">
        <div className="noflay-text-loader">
          <div className="noflay-words">
            <span className="noflay-word">NOFLAY</span>
            <span className="noflay-word">NETWORKS</span>
            <span className="noflay-word">NOFLAY</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default NoflayTextAnimation;
