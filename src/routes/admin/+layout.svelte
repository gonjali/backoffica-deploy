<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';

	onMount(() => {
		// Check if user is authenticated
		const token = localStorage.getItem('authToken');
		if (!token) {
			goto('/');
		}
	});
</script>

<slot /> 