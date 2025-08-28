import { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import './App.css'

function App() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

   const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isRunning) {
      intervalId = setInterval(() => {
        const newCount = count + 1;
        setCount(newCount);

      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isRunning, count ]);

  return (
    <>
     <div className='head'>
      <Button className='a' variant="primary" onClick={handleShow}>
        <div className='a'>Open Model</div> 
      </Button>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>React Background Count-down Timer</Modal.Title>
          {/* <Button variant="secondary" onClick={handleClose}>
           X Close
          </Button> */}
        </Modal.Header>
        {/* <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body> */}
         <Modal.Body><div className="count">{count}</div></Modal.Body>
        <Modal.Footer>
          <div className= "counter-content" >
         <button className="btns" onClick={() => setIsRunning((prev) => !prev)}>
            {isRunning ? "Stop Counter" : "Start Counter"}
          </button>
    </div>

        </Modal.Footer>
      </Modal>
    </>
  );
}

export default App;