<script lang="ts">
    import { onMount } from "svelte";
    import Webcam from "./Webcam.svelte";

    import * as faceapi from "face-api.js";
    import type { FaceExpressions } from "face-api.js";

    const DETECTION_GAP = 250;
    const CONFIDENCE_THRESHOLD = 0.7;

    let { error = $bindable() }: { error: string | null } = $props();

    let canvas: HTMLCanvasElement | null = $state(null);
    let url: string | null = $state(null);
    let hidden: boolean = $state(true);

    const calculateUrl = (expression: FaceExpressions): string => {
        const list = expression.asSortedArray();

        return `${list[0].expression}/${list[1].expression}.jpg`;
    };

    const run = async () => {
        if (!canvas) {
            return;
        }

        const detection = await faceapi
            .detectSingleFace(canvas)
            .withFaceExpressions();

        if (detection) {
            const [topExpression] = detection.expressions.asSortedArray();

            if (
                url == null ||
                topExpression.probability > CONFIDENCE_THRESHOLD
            ) {
                url = calculateUrl(detection.expressions);
            }
        }

        setTimeout(run, DETECTION_GAP);
    };

    onMount(run);
</script>

<p class="text-sm">Make faces at the camera :)</p>

{#if url}
    <img src={`expressions/${url}`} alt="you as a hamster" />
{:else}
    <p>No Face Detected!</p>
{/if}

<Webcam bind:canvas bind:error bind:hidden />

<div class="w-full flex items-center">
    <button onclick={() => (hidden = !hidden)} class="btn btn-xs btn-primary"
        >{hidden ? "Show" : "Hide"} Camera
    </button>

    <p class="flex-1 text-right text-sm">
        <a class="link" href="https://github.com/grantshandy/hamster-reaction">
            &copy; 2025 Grant Handy
        </a>
        | Art:
        <a class="link" href="https://www.instagram.com/almarts27/">
            @almarts27
        </a>
    </p>
</div>
