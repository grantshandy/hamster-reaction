<script lang="ts">
    import * as faceapi from "face-api.js";
    import Webcam from "./Webcam.svelte";
    import { onMount } from "svelte";
    import type { FaceExpressions } from "face-api.js";
    import { calculateUrl } from "../expressions";

    const DETECTION_GAP = 400;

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
    <img
        src={`/expressions/${calculateUrl(detection.expressions)}`}
        alt="you as a hamster"
    />

    {#each detection.expressions.asSortedArray() as foo}
        <p>{foo.expression}: {Math.floor(foo.probability * 100)}%</p>
    {/each}
{/if}
