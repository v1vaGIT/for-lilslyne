import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import gifka from '../assets/cat.gif';
import LockIcon from '@mui/icons-material/Lock';
import Snackbar from '@mui/material/Snackbar';

import { useState } from 'react';

function FinalPage({setStep}){

    const [showSnack, setShowSnack] = useState(false)
    
    return (
        <>
        <Box sx={{
            padding: '16px', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center'
        }}
        >
        <Box
          sx={{
            width: 'calc(100% - 32px)',
            maxWidth: '445px',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            boxShadow: 24,
            bgcolor: 'background.paper',
            padding: '16px'
          }}
        >
            <Button  
                variant='text'
                onClick={() => setStep(4)}
                sx={{width: '162px', padding: '0'}}
            >
                &#8592; Вернуться назад
            </Button>
            <Box></Box>

                <Typography variant="body1">
                    С юбилеем тебя! 🌸
                </Typography>

                <Typography variant="body1">
                    Хочу пожелать всего самого наилучшего!
                </Typography>

                <Typography variant="body1">
                    Чтобы в жизни было много ярких и классных моментов! 🥳
                </Typography>

                <Typography variant="body1">
                    Чтобы окружали тебя только прекрасные люди, а не всякие мрази! (фу, мрази 🤢)
                </Typography>

                <Typography variant="body1">
                    Денег (сто тыщ миллионов) 💶
                </Typography>

                <Typography variant="body1">
                    Тачек (розовенькую Тойоту Ярис) 🚙
                </Typography>

                <Typography variant="body1">
                    Админок (быть важной тётей) 👸🏼
                </Typography>

                <Typography variant="body1">
                    И успехов с Фижмой! (КАКАЯ ЕЩЁ ФИЖМА?! Figma) 🎨
                </Typography>

                <Typography variant="body1">
                    Ты большая молодец, днем рождения! Воть... 🥰
                </Typography>

                <Typography variant="body1">
                    А если вдруг будет тяжелый или грустный день, то стоит расслабиться под звуки котика иви-ви💜
                </Typography>

                <Link href="https://www.instagram.com/reel/DMr8N4Cy-fM/?igsh=MTgwdHI0MmNqNWhlOQ==" target="_blank">Вот кстати ссылочка на него в инстаграмме</Link>

                <Box
                    component="img"
                    src={gifka}
                    alt="gif"
                    sx={{ width: "100%" }}
                />
            <Box></Box>
            <Button  
                variant='contained'
                color='secondary'
                onClick={() => setStep(0)}
            >
                Вернуться в начало
            </Button>
        </Box>
        </Box>
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'right',
            marginTop: '30px'
          }}
        >
          <Button
            sx={{
            color: '#070707',
            backgroundColor: '#f5e980',
            marginRight: '20px'
            }}
            onClick={() => setShowSnack(true)}
        >
        Черновики <LockIcon/>
        </Button>
        <Snackbar
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            open={showSnack}
            autoHideDuration={2000}
            onClose={() => setShowSnack(false)}
            message={'Они пока не готовы, попробуйте зайти позже...'}
        />
        </Box>
        </>
    )
}

export default FinalPage