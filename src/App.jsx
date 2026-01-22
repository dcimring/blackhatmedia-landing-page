import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';

const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*<>[]{}';
    const fontSize = 14;
    const columns = width / fontSize;
    const drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)'; // Fade effect
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#0F0'; // Green text
      ctx.font = `${fontSize}px 'Space Mono'`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        // Randomly make some characters brighter/white for "sparkle"
        if (Math.random() > 0.975) {
             ctx.fillStyle = '#FFF';
        } else {
             ctx.fillStyle = '#00ff41';
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
        clearInterval(interval);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, opacity: 0.2 }}
    />
  );
};

const GlitchText = ({ text }) => {
  return (
    <div className="glitch-wrapper">
      <h1 className="glitch" data-text={text}>{text}</h1>
    </div>
  );
};

const Scanlines = () => (
    <div className="scanlines"></div>
);

function App() {
  const [loadingText, setLoadingText] = useState('');
  const fullText = "SYSTEM INITIALIZATION...";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setLoadingText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <MatrixRain />
      <Scanlines />
      
      <main className="content">
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="terminal-window"
        >
            <div className="terminal-header">
                <div className="buttons">
                    <span className="btn red"></span>
                    <span className="btn yellow"></span>
                    <span className="btn green"></span>
                </div>
                <div className="title">bash -- root@blackhat: ~</div>
            </div>
            <div className="terminal-body">
                <div className="command-line">
                    <span className="prompt">root@blackhat:~$</span>
                    <span className="command"> ./launch_sequence.sh</span>
                </div>
                <div className="output">
                    <p>{'>'} Loading core modules...</p>
                    <p>{'>'} Bypassing firewalls...</p>
                    <p>{'>'} Establishing secure connection...</p>
                    <br />
                    <GlitchText text="BLACK HAT MEDIA" />
                    <br />
                    <p className="blinking-cursor">{loadingText}<span className="cursor">█</span></p>
                </div>
            </div>
        </motion.div>
        
        <motion.footer 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="footer"
        >
            <p>ENCRYPTED // SECURE // ANONYMOUS</p>
        </motion.footer>
      </main>
    </div>
  );
}

export default App;