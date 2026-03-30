import React, { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Mic, MicOff, PhoneOff, Maximize2, Minimize2 } from 'lucide-react';
import { videoService } from '../../services/videoService';
import Button from '../common/Button';

interface VideoConsultationProps {
    rdvId: string;
    onClose: () => void;
    patientName: string;
}

const VideoConsultation: React.FC<VideoConsultationProps> = ({ rdvId, onClose, patientName }) => {
    const localVideoRef = useRef<HTMLVideoElement>(null);
    const remoteVideoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [isConnecting, setIsConnecting] = useState(true);
    const [remoteStreamLoaded, setRemoteStreamLoaded] = useState(false);

    useEffect(() => {
        const initCall = async () => {
            try {
                videoService.connect();
                const localStream = await videoService.startLocalStream();
                if (localVideoRef.current) {
                    localVideoRef.current.srcObject = localStream;
                }

                videoService.setupPeerConnection(rdvId, (remoteStream) => {
                    if (remoteVideoRef.current) {
                        remoteVideoRef.current.srcObject = remoteStream;
                        setRemoteStreamLoaded(true);
                        setIsConnecting(false);
                    }
                });
            } catch (err) {
                console.error('Call initialization failed:', err);
                alert('Impossible d\'accéder à la caméra ou au micro.');
                onClose();
            }
        };

        initCall();

        return () => {
            videoService.disconnect(rdvId);
        };
    }, [rdvId]);

    const handleToggleMute = () => {
        const newMute = !isMuted;
        setIsMuted(newMute);
        videoService.toggleAudio(!newMute);
    };

    const handleToggleVideo = () => {
        const newVideoOff = !isVideoOff;
        setIsVideoOff(newVideoOff);
        videoService.toggleVideo(!newVideoOff);
    };

    return (
        <div className="fixed inset-0 z-[100] bg-gray-900 flex flex-col items-center justify-center p-4">
            {/* Header / Info */}
            <div className="absolute top-6 left-6 text-white z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center font-bold">
                        VC
                    </div>
                    <div>
                        <h2 className="font-bold text-lg">Consultation en cours</h2>
                        <p className="text-sm text-gray-400">Patient: {patientName}</p>
                    </div>
                </div>
            </div>

            {/* Main Video Area */}
            <div className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
                {/* Remote Video (Full Size) */}
                {isConnecting && !remoteStreamLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-gray-900/80 z-20">
                        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                        <p className="font-medium">En attente de l'autre participant...</p>
                    </div>
                )}
                
                <video
                    ref={remoteVideoRef}
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                />

                {/* Local Video (PiP) */}
                <div className="absolute bottom-6 right-6 w-32 sm:w-48 aspect-video bg-gray-800 rounded-2xl overflow-hidden border-2 border-primary-500 shadow-xl z-30">
                    <video
                        ref={localVideoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                    />
                    {isVideoOff && (
                        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                            <CameraOff className="w-8 h-8 text-gray-400" />
                        </div>
                    )}
                </div>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center gap-4">
                <button
                    onClick={handleToggleMute}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isMuted ? 'bg-danger-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                >
                    {isMuted ? <MicOff /> : <Mic />}
                </button>
                
                <button
                    onClick={handleToggleVideo}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isVideoOff ? 'bg-danger-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
                >
                    {isVideoOff ? <CameraOff /> : <Camera />}
                </button>

                <button
                    onClick={onClose}
                    className="w-16 h-16 rounded-full bg-danger-600 text-white flex items-center justify-center hover:bg-danger-700 shadow-lg shadow-danger-900/40 transition-all hover:scale-110"
                    title="Terminer l'appel"
                >
                    <PhoneOff className="w-8 h-8" />
                </button>
            </div>
        </div>
    );
};

export default VideoConsultation;
