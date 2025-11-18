import { useEffect, useRef } from 'react';
import cloudinary from 'cloudinary-video-player';
import 'cloudinary-video-player/cld-video-player.min.css';

const VideoPlayer = ({ id, publicId}) => {
  const cloudinaryRef = useRef();
  const playerRef = useRef();

  useEffect(() => {
    if (cloudinaryRef.current) return;

    cloudinaryRef.current = cloudinary;

    const player = cloudinaryRef.current.videoPlayer(playerRef.current, {
      cloud_name: 'ugwutotheeshoes',
      secure: true,
      controls: true,
    }, { playedEventPercents: [10, 50, 90], playedEventTimes: [60, 120, 180] });
    player.source(publicId);
    player.on('percentsplayed', (event) => {
        console.log(event.eventData.percent + " percents played") 
    })
    
    player.on('timeplayed', (event) => {
        console.log(event.eventData.time + " seconds played") 
    })
  }, []);



  return (
    <div className="videoContainer">
      <video
        ref={playerRef}
        id={id}
        className="cld-video-player cld-fluid"
      />
    </div>
  );
};

export default VideoPlayer;
