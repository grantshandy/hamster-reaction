<script lang="ts">
    import { onMount } from "svelte";

    let {
        canvas = $bindable(),
        hidden = $bindable(),
        error = $bindable(),
    }: {
        canvas: HTMLCanvasElement | null;
        hidden: boolean;
        error: string | null;
    } = $props();

    const SIZE = 320;

    let video: HTMLVideoElement;

    onMount(() => {
        if (!canvas) {
            console.log("no canvas");
            return;
        }

        const ctx = canvas.getContext("2d");
        let stream: MediaStream | null = null;

        navigator.mediaDevices
            .getUserMedia({
                video: { width: SIZE, height: SIZE },
            })
            .then((s) => {
                stream = s;
                video.srcObject = stream;
                video.muted = true;
                video.play();
            })
            .catch((err) => {
                console.error("Error accessing webcam:", err);

                if (err.name === "NotFoundError") {
                    error =
                        "No camera found on your device. Please connect a webcam.";
                } else if (
                    err.name === "NotAllowedError" ||
                    err.name === "SecurityError"
                ) {
                    error =
                        "Permission to access the camera was denied. Please grant access in your browser settings.";
                } else if (err.name === "OverconstrainedError") {
                    error =
                        "The requested resolution (640x480) is not supported by your camera.";
                } else {
                    error = `An unknown error occurred: ${err.message}`;
                }
            });

        const drawFrame = () => {
            if (video.paused || video.ended || !ctx) {
                return;
            }

            ctx.drawImage(video, 0, 0, SIZE, SIZE);
            requestAnimationFrame(drawFrame);
        };

        video.addEventListener("play", drawFrame);

        return () => {
            canvas = null;
            stream?.getTracks().forEach((track) => track.stop());
        };
    });
</script>

<div>
    <canvas bind:this={canvas} width={SIZE} height={SIZE} class:hidden></canvas>
    <video
        bind:this={video}
        style="display: none;"
        width={SIZE}
        height={SIZE}
        muted
    ></video>
</div>
