import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import video2 from '../assets/video2.mp4';
import { useRef, useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import IconButton from '@mui/material/IconButton';

function VideoPage2({setStep}){

    const videoRef = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [firstPlay, setFirstPlay] = useState(false);

    return (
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
                onClick={() => setStep(3)}
                sx={{width: '162px', padding: '0'}}
            >
                &#8592; Вернуться назад
            </Button>
            <Box></Box>
            <Card sx={{ display: 'flex', backgroundColor: 'grey.200' }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', }}>
                    <CardContent sx={{ flex: '1 0 auto' }}>
                    <Typography component="div" variant='body1'>
                        Ну а если серьезно, то с тобой у меня такие ассоциации
                    </Typography>
                    <Box
                      sx={{
                        width: '100%',
                        margin: '12px 0px',
                        maxWidth: '413px',
                        height: 'auto',
                        minHeight: '397px',
                        border: '1px solid #303030'
                      }}
                    >
                        <video
                            ref={videoRef}
                            src={video2}
                            controls={false}
                            loop={false}
                            style={{
                                width: '100%',
                                maxWidth: '413px',
                                display: playing ? 'block' : 'none'
                            }}
                            onEnded={() => setPlaying(false)}
                        />
                    </Box>
                    <Button
                        variant="outlined"
                        color='secondary'
                        fullWidth={true}
                        onClick={() => {
                            const video = videoRef.current;

                            if (!video) return;

                            video.currentTime = 0; // старт с начала
                            video.play();
                            setPlaying(true);
                            setFirstPlay(true);
                        }}
                    >
                        <Typography
                            variant="subtitle1"
                            component="div"
                            sx={{ color: 'text.secondary' }}
                        >
                            Посмотреть
                            <IconButton aria-label="play/pause">
                                <PlayArrowIcon sx={{ height: 38, width: 38 }} />
                            </IconButton>
                        </Typography>
                    </Button>
                    </CardContent>
                </Box>
            </Card>
            {
              firstPlay &&
              <Button  
                    variant='contained'
                    color='secondary'  
                    onClick={() => setStep(5)}
                >
                    Тык после просмотра
                </Button>
            }
        </Box>
        </Box>
    )
}

export default VideoPage2