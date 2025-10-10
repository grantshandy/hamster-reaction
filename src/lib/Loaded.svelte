<script lang="ts">
    import * as faceapi from "face-api.js";
    import Webcam from "./Webcam.svelte";

    let canvas: HTMLCanvasElement | null = $state(null);

    let detection: faceapi.WithFaceExpressions<{
        detection: faceapi.FaceDetection;
    }> | null = $state(null);

    const run = async () => {
        if (!canvas) {
            console.error("no source");
            return;
        }

        console.log("running");

        detection =
            (await faceapi.detectSingleFace(canvas).withFaceExpressions()) ??
            null;
    };
</script>

<Webcam bind:canvas />

<button class="btn btn-primary" onclick={run}>Run</button>

{#if detection}
    {#each detection.expressions.asSortedArray() as foo}
        <p>{foo.expression}: {foo.probability * 100}%</p>
    {/each}
{/if}
