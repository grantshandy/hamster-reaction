<script lang="ts">
    import * as faceapi from "face-api.js";
    import Loaded from "./lib/Loaded.svelte";

    const load = async () => {
        await faceapi.loadFaceExpressionModel("/models");
        await faceapi.loadSsdMobilenetv1Model("/models");
    };

    const loaded = () =>
        faceapi.nets.faceExpressionNet.isLoaded &&
        faceapi.nets.ssdMobilenetv1.isLoaded;
</script>

<main class="p-2 space-y-3">
    <h1 class="text-xl font-semibold">Title Here</h1>

    {#await load()}
        <p>Loading Model...</p>
    {:then}
        {#if loaded()}
            <Loaded />
        {:else}
            <p>Failed to load model</p>
        {/if}
    {/await}
</main>
