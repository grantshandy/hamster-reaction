<script lang="ts">
    import * as faceapi from "face-api.js";
    import Loaded from "./lib/Loaded.svelte";
    import { onMount } from "svelte";

    let error: string | null = $state(null);
    let loading = $state(true);

    onMount(() =>
        faceapi
            .loadFaceExpressionModel("models")
            .then(() => faceapi.loadSsdMobilenetv1Model("models"))
            .catch((e) => (error = `${e}`))
            .then(() => {
                if (
                    !faceapi.nets.faceExpressionNet.isLoaded ||
                    !faceapi.nets.ssdMobilenetv1.isLoaded
                ) {
                    error = "Failed to load detection models";
                } else {
                    loading = false;
                }
            }),
    );
</script>

<main class="p-4 space-y-3 flex flex-col items-center">
    <h1 class="text-2xl font-semibold text-center">You as a hamster idk</h1>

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

    {#if loading}
        <span class="loading loading-spinner loading-md"></span>
    {:else}
        <Loaded bind:error />
    {/if}
</main>
