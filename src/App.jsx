import viteLogo from './assets/vite.svg'
import Box from '@mui/material/Box';
import BirthdayModal from './components/BirthdayModal';
import useStore from './components/useStore';
import RoseModal from './components/RoseModal';
import Postcard from './components/Postcard';
import VideoPage from './components/VideoPage';
import VideoPage2 from './components/VideoPage2';
import FinalPage from './components/FinalPage';

function App() {

  const {
    step,
    setStep,
    roseAmount,
    setRoseAmount
  } = useStore()

  return (
    <Box sx={{
      backgroundColor: 'grey.700',
      width: '100%',
      minHeight: '100vh',
      paddingBottom: '90px'
    }}> 
      {
        step === 0 &&
        <BirthdayModal setStep={setStep}/>
      }
      {
        step === 1 &&
        <RoseModal setStep={setStep} setRoseAmount={setRoseAmount}/>
      }
      {
        step === 2 &&
        <Postcard setStep={setStep} roseAmount={roseAmount}/>
      }
      {
        step === 3 &&
        <VideoPage setStep={setStep}/>
      }
      {
        step === 4 &&
        <VideoPage2 setStep={setStep}/>
      }
      {
        step === 5 &&
        <FinalPage setStep={setStep}/>
      }
    </Box>
  )
}

export default App
