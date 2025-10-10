<script lang="ts">
    import { onMount } from "svelte";

    let video: HTMLVideoElement;
    let { canvas = $bindable() }: { canvas: HTMLCanvasElement | null } =
        $props();

    const width = 640;
    const height = 480;

    let error: string | null = $state(null);

    onMount(() => {
        if (!canvas) {
            console.log("no canvas");
            return;
        }

        const ctx = canvas.getContext("2d");
        let stream: MediaStream | null = null;

        navigator.mediaDevices
            .getUserMedia({
                video: { width, height },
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

            ctx.drawImage(video, 0, 0, width, height);
            requestAnimationFrame(drawFrame);
        };

        video.addEventListener("play", drawFrame);

        return () => {
            canvas = null;
            stream?.getTracks().forEach((track) => track.stop());
        };
    });
</script>

{#if error}
    <div role="alert" class="alert alert-error">
        <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
        >
            <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
        </svg>
        <span>Error: {error}</span>
    </div>
{/if}

<canvas bind:this={canvas} {width} {height}></canvas>

<video bind:this={video} style="display: none;" {width} {height} muted></video>
