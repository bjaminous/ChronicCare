import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

class VideoService {
    private socket: Socket | null = null;
    private peerConnection: RTCPeerConnection | null = null;
    private localStream: MediaStream | null = null;
    private onRemoteStreamCallback: ((stream: MediaStream) => void) | null = null;

    private config: RTCConfiguration = {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
        ]
    };

    connect() {
        if (!this.socket) {
            this.socket = io(SOCKET_URL, {
                withCredentials: true
            });
        }
    }

    async startLocalStream() {
        try {
            this.localStream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            });
            return this.localStream;
        } catch (error) {
            console.error('Error accessing media devices:', error);
            throw error;
        }
    }

    setupPeerConnection(rdvId: string, onRemoteStream: (stream: MediaStream) => void) {
        this.onRemoteStreamCallback = onRemoteStream;
        this.peerConnection = new RTCPeerConnection(this.config);

        // Add local tracks to peer connection
        this.localStream?.getTracks().forEach(track => {
            if (this.localStream) {
                this.peerConnection?.addTrack(track, this.localStream);
            }
        });

        // Handle incoming tracks
        this.peerConnection.ontrack = (event) => {
            if (event.streams && event.streams[0]) {
                this.onRemoteStreamCallback?.(event.streams[0]);
            }
        };

        // Handle ICE candidates
        this.peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
                this.socket?.emit('signal', {
                    room: `consultation_${rdvId}`,
                    signal: { type: 'candidate', candidate: event.candidate }
                });
            }
        };

        // Listen for signals from server
        this.socket?.on('signal', async (data) => {
            const { signal } = data;
            
            if (signal.type === 'offer') {
                await this.peerConnection?.setRemoteDescription(new RTCSessionDescription(signal));
                const answer = await this.peerConnection?.createAnswer();
                await this.peerConnection?.setLocalDescription(answer);
                this.socket?.emit('signal', {
                    room: `consultation_${rdvId}`,
                    signal: answer
                });
            } else if (signal.type === 'answer') {
                await this.peerConnection?.setRemoteDescription(new RTCSessionDescription(signal));
            } else if (signal.type === 'candidate') {
                try {
                    await this.peerConnection?.addIceCandidate(new RTCIceCandidate(signal.candidate));
                } catch (e) {
                    console.error('Error adding received ice candidate', e);
                }
            }
        });

        // Join the room
        this.socket?.emit('join-consultation', rdvId);

        // If someone is already there, start the call
        this.socket?.on('user-joined', async () => {
            const offer = await this.peerConnection?.createOffer();
            await this.peerConnection?.setLocalDescription(offer);
            this.socket?.emit('signal', {
                room: `consultation_${rdvId}`,
                signal: offer
            });
        });
    }

    toggleAudio(enabled: boolean) {
        this.localStream?.getAudioTracks().forEach(track => track.enabled = enabled);
    }

    toggleVideo(enabled: boolean) {
        this.localStream?.getVideoTracks().forEach(track => track.enabled = enabled);
    }

    disconnect(rdvId: string) {
        this.socket?.emit('leave-consultation', rdvId);
        this.localStream?.getTracks().forEach(track => track.stop());
        this.peerConnection?.close();
        this.peerConnection = null;
        this.localStream = null;
    }
}

export const videoService = new VideoService();
