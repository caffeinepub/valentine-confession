import { useState, useRef } from 'react';

type VisualState = 'default' | 'state-red' | 'state-deep-red';

function App() {
  const [step, setStep] = useState(0);
  const [visualState, setVisualState] = useState<VisualState>('default');
  const [shapeText, setShapeText] = useState('hey lokkhi');
  const [optionsContent, setOptionsContent] = useState<React.ReactNode>(null);
  const [musicPlaying, setMusicPlaying] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleShapeClick = () => {
    const nextStep = step + 1;
    setStep(nextStep);
    setOptionsContent(null);

    switch (nextStep) {
      case 1:
        setShapeText("I've known you for a while as a friend and as a lover and I've been thankful ever since");
        setVisualState('default');
        break;
      case 2:
        setShapeText("and never have I ever loved and wanted someone more than you nor I ever will, you're the best thing that happened to me and I'll never get tired of saying that");
        setVisualState('state-red');
        break;
      case 3:
        setShapeText("I don't know much about valentine I didn't know when to ask I thought I had to ask at 10 February or something lol. I love you so much so my dumbass was waiting for the perfect moment");
        setVisualState('state-deep-red');
        break;
      case 4:
        setShapeText("I love you lokkhi I really do no matter how hard I try I could never show you how much I love you but I hope I manage to show a fraction of it through time and efforts");
        setVisualState('state-deep-red');
        break;
      case 5:
        setShapeText("will you be my valentine");
        setVisualState('state-deep-red');
        showValentineOptions();
        break;
    }
  };

  const showValentineOptions = () => {
    setOptionsContent(
      <>
        <button className="option-btn btn-yes" onClick={handleYesClick}>
          yes 🗣️🔥
        </button>
        <button className="option-btn btn-no" onClick={handleNoClick}>
          no 🥀💔
        </button>
      </>
    );
  };

  const handleYesClick = () => {
    setShapeText('yeyyyyy');
    setOptionsContent(null);
  };

  const handleNoClick = () => {
    setShapeText('are you sure you didn\'t misclick');
    setOptionsContent(
      <>
        <button className="option-btn btn-no" onClick={handleMisclickedYes}>
          yeah right sure misclicked 🥀💔
        </button>
        <button className="option-btn btn-no" onClick={handleNuhUh}>
          Nuh-uh
        </button>
      </>
    );
  };

  const handleMisclickedYes = () => {
    setStep(4);
    setShapeText("will you be my valentine");
    showValentineOptions();
  };

  const handleNuhUh = () => {
    setShapeText('come on you misclicked again 🤓☝🏻');
    setOptionsContent(
      <>
        <button className="option-btn btn-no" onClick={handleYeahIDid}>
          Yeah I did
        </button>
        <button className="option-btn btn-no" onClick={handleNoIDidnt}>
          No I didn't
        </button>
      </>
    );
  };

  const handleYeahIDid = () => {
    setStep(4);
    setShapeText("will you be my valentine");
    showValentineOptions();
  };

  const handleNoIDidnt = () => {
    setShapeText('ykw no more options');
    setOptionsContent(
      <>
        <button className="option-btn btn-yes" onClick={handleFinalYes}>
          yes
        </button>
        <button className="option-btn btn-yes" onClick={handleFinalYes}>
          yes
        </button>
      </>
    );
  };

  const handleFinalYes = () => {
    setShapeText('yeyyy');
    setOptionsContent(null);
  };

  const handleSoundToggle = () => {
    if (iframeRef.current) {
      const command = musicPlaying ? 'pauseVideo' : 'playVideo';
      iframeRef.current.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func: command, args: '' }),
        '*'
      );
      setMusicPlaying(!musicPlaying);
    }
  };

  const getShapeClasses = () => {
    const baseClasses = 'interactive-shape';
    const stateClass = visualState === 'state-red' ? 'state-red' : visualState === 'state-deep-red' ? 'state-deep-red' : '';
    const borderClass = step >= 1 ? 'rounded-shape' : '';
    return `${baseClasses} ${stateClass} ${borderClass}`.trim();
  };

  return (
    <div className="app-container">
      <div className="content-wrapper">
        <div className={getShapeClasses()} onClick={handleShapeClick}>
          {shapeText}
        </div>
        {optionsContent && (
          <div className="option-container">
            {optionsContent}
          </div>
        )}
      </div>

      <button className="sound-toggle" onClick={handleSoundToggle}>
        {musicPlaying ? '🔊' : '🔇'}
      </button>

      <iframe
        ref={iframeRef}
        className="bg-music"
        width="1"
        height="1"
        src="https://www.youtube.com/embed/41IaR01vEb0?si=miQ_JsCygzxNeQCI&controls=0&autoplay=1&enablejsapi=1"
        title="YouTube Music"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  );
}

export default App;
