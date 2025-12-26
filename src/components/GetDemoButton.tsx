
import React from 'react';

interface GetDemoButtonProps {
  onClick?: () => void;
}

const GetDemoButton: React.FC<GetDemoButtonProps> = ({ onClick }) => {
  return (
    <>
      <style>{`
        .demo-btn-container {
          perspective: 30rem;
        }
        
        .demo-btn {
          background: transparent;
          color: #fff;
          font-size: 15px;
          text-transform: uppercase;
          font-weight: 600;
          border: none;
          padding: 12px 24px;
          cursor: pointer;
          position: relative;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.308);
          overflow: hidden; /* Ensures the pseudo-element stays inside border-radius */
        }

        .demo-btn::before {
          content: "";
          display: block;
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          border-radius: 10px;
          background: linear-gradient(
            320deg,
            rgba(0, 140, 255, 0.678),
            rgba(128, 0, 128, 0.308)
          );
          z-index: 1;
          transition: background 3s;
        }

        .demo-btn span {
          position: relative;
          z-index: 2;
        }

        .demo-btn:hover::before {
          animation: rotate 1s;
          transition: all 0.5s;
        }

        @keyframes rotate {
          0% {
            transform: rotateY(180deg);
          }
          100% {
            transform: rotateY(360deg);
          }
        }
      `}</style>
      <div className="demo-btn-container">
        <button className="demo-btn" onClick={onClick}>
          <span>Get A Demo</span>
        </button>
      </div>
    </>
  );
};

export default GetDemoButton;
