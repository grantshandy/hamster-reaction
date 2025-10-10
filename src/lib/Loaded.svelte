<script lang="ts">
    import * as faceapi from "face-api.js";
    import Webcam from "./Webcam.svelte";
    import { onMount } from "svelte";
    import type { FaceExpressions } from "face-api.js";

    const DETECTION_GAP = 250;

    let canvas: HTMLCanvasElement | null = $state(null);

    let detection: { expressions: FaceExpressions } | null = $state(null);

    const run = async () => {
        if (!canvas) {
            return;
        }

        detection =
            (await faceapi.detectSingleFace(canvas).withFaceExpressions()) ??
            null;

        setTimeout(run, DETECTION_GAP);
    };

    onMount(run);
</script>

<Webcam bind:canvas />

{#if detection}
    {#each detection.expressions.asSortedArray() as foo}
        <p>{foo.expression}: {Math.floor(foo.probability * 100)}%</p>
    {/each}
{/if}
