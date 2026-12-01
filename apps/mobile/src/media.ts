import { createVideoPlayer } from "expo-video";
export async function videoDuration(uri: string): Promise<number> {
  return new Promise((resolve) => {
    const player = createVideoPlayer(null);
    const done = (duration: number) => {
      clearTimeout(timer);
      subscription.remove();
      player.release();
      resolve(Number.isFinite(duration) ? duration : 0);
    };
    const subscription = player.addListener("sourceLoad", (event) =>
      done(event.duration),
    );
    const timer = setTimeout(() => done(0), 10000);
    player.replaceAsync(uri).catch(() => done(0));
  });
}
