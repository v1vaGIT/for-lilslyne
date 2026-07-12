import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

import { useState } from 'react';
import dayjs from 'dayjs';

import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '274px',
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  borderRadius: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

function BirthdayModal({setStep}) {

    const [birthday, setBirthday] = useState(null);
    const [error, setError] = useState(false);
    const [showSnack, setShowSnack] = useState(false)

    const handleSubmit = () => {
        const targetDate = dayjs('2001-07-13');

        const isValid =
        birthday &&
        birthday.format('DD.MM.YYYY') === targetDate.format('DD.MM.YYYY');

        setError(!isValid);

        if (isValid) {
        setShowSnack(true)
        setTimeout(() => {
         setStep(1)   
        }, 2200);
        }
    };

    const nextStep = (event, reason) => {
        if (reason === 'clickaway') {
        return;
        }

        setShowSnack(false)
        setStep(1)
    }

    return (
        <Modal
            open={true}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={style}>
            <Typography id="modal-modal-title" variant="h6" component="h2">
                Введите дату рождения
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                format="DD.MM.YYYY"
                value={birthday}
                onChange={setBirthday}
                slotProps={{
                textField: {
                    error,
                    helperText: error ? 'Неверная дата рождения' : '',
                },
                }}
            />

            <Button 
              onClick={handleSubmit} 
              variant='contained' 
              color='secondary'
            >
                Проверить
            </Button>
            <Snackbar
              anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
              open={showSnack}
              autoHideDuration={2000}
              onClose={nextStep}
            >
                <Alert
                    severity="success"
                    variant="filled"
                    sx={{ width: '242px', marginBottom: '12px' }}
                    >
                    Крутая дата рождения!
                </Alert>
            </Snackbar>
            </LocalizationProvider>
            </Box>
        </Modal>
    )
}

export default BirthdayModal
