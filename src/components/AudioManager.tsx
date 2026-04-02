/**
 * Audio in Remotion
 *
 * To add audio to the video:
 * 1. Source royalty-free audio:
 *    - Epidemic Sound (epidemicsound.com)
 *    - Artlist (artlist.io)
 *    - Freesound (freesound.org)
 *
 * 2. Place audio files in public/ folder:
 *    - public/audio/background-music.mp3
 *    - public/audio/whoosh.mp3
 *    - public/audio/success-chime.mp3
 *
 * 3. Use Remotion's useAudio hook:
 *    import { useAudio } from "remotion";
 *    const { isLoading } = useAudio("audio/background-music.mp3");
 *
 * Audio timing from spec:
 * - Ambient tension: Scene 1 (Hook)
 * - Chime: Scene 2 (Brand Reveal)
 * - Click sounds: Scene 3 (Checkout)
 * - Success chime: Scene 3 (Payment complete)
 * - Pop sounds: Scene 4 (Icons appearing)
 * - Cash register: Scene 5 (Balance reveal)
 * - Finish sound: Scene 6 (CTA)
 * - Background music: All scenes
 */

// Placeholder component - audio not yet implemented
export const AudioManager: React.FC = () => null;