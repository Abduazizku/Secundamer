import { useState, useEffect } from 'react';
import Button from '../Button/Button';

function Secunds() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else if (!isRunning && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const IsStart = () => setIsRunning(true);
  const IsStop = () => setIsRunning(false);
  const IsReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Sekundomer</h1>
      <h2>{seconds} sekund</h2>
      <Button onClick={IsStart} title='Start'/>
      <Button onClick={IsStop} title='Stop'/>
      <Button onClick={IsReset} title='Refresh'/>
    </div>
  );
}

export default Secunds;
