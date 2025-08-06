<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	
	let dashboardData: any = null;
	let loading = true;
	let error = '';

	onMount(async () => {
		await loadDashboardData();
	});

	async function loadDashboardData() {
		try {
			const token = localStorage.getItem('authToken');
			if (!token) {
				goto('/');
				return;
			}

			const response = await fetch('/api/admin/dashboard', {
				headers: {
					'Authorization': `Bearer ${token}`
				}
			});

			if (response.status === 401) {
				localStorage.removeItem('authToken');
				goto('/');
				return;
			}

			const data = await response.json();
			if (data.success) {
				dashboardData = data.data;
			} else {
				error = data.message;
			}
		} catch (err) {
			error = 'Failed to load dashboard data';
		} finally {
			loading = false;
		}
	}

	function handleLogout() {
		localStorage.removeItem('authToken');
		goto('/');
	}
</script>

<svelte:head>
	<title>Admin Dashboard</title>
</svelte:head>

<div class="admin-container">
	<!-- Header -->
	<header class="header">
		<div class="header-content">
			<h1 class="header-title">Admin Dashboard</h1>
			<button on:click={handleLogout} class="logout-btn">
				<svg class="btn-icon" fill="currentColor" viewBox="0 0 20 20">
					<path fill-rule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clip-rule="evenodd" />
				</svg>
				Logout
			</button>
		</div>
	</header>

	<!-- Main Content -->
	<main class="main-content">
		{#if loading}
			<div class="loading">
				<div class="spinner"></div>
				<p>Loading dashboard...</p>
			</div>
		{:else if error}
			<div class="error">
				<p>{error}</p>
				<button on:click={loadDashboardData} class="retry-btn">Retry</button>
			</div>
		{:else if dashboardData}
			<div class="dashboard">
				<!-- Welcome Message -->
				<div class="welcome-card">
					<h2>{dashboardData.message}</h2>
					<p>Role: {dashboardData.role}</p>
				</div>

				<!-- Stats Grid -->
				<div class="stats-grid">
					<div class="stat-card">
						<div class="stat-icon">
							<svg fill="currentColor" viewBox="0 0 20 20">
								<path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z" />
							</svg>
						</div>
						<div class="stat-content">
							<h3>Total Users</h3>
							<p class="stat-value">{dashboardData.dashboard.totalUsers.toLocaleString()}</p>
						</div>
					</div>

					<div class="stat-card">
						<div class="stat-icon">
							<svg fill="currentColor" viewBox="0 0 20 20">
								<path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
							</svg>
						</div>
						<div class="stat-content">
							<h3>Active Services</h3>
							<p class="stat-value">{dashboardData.dashboard.activeServices}</p>
						</div>
					</div>

					<div class="stat-card">
						<div class="stat-icon">
							<svg fill="currentColor" viewBox="0 0 20 20">
								<path fill-rule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
							</svg>
						</div>
						<div class="stat-content">
							<h3>Revenue</h3>
							<p class="stat-value">${dashboardData.dashboard.revenue.toLocaleString()}</p>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</main>
</div>

<style>
	.admin-container {
		min-height: 100vh;
		background-color: #0a0a0a;
		color: white;
		font-family: 'Inter', sans-serif;
	}

	.header {
		background-color: #1f2937;
		border-bottom: 1px solid #374151;
		padding: 1rem 2rem;
	}

	.header-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		max-width: 1200px;
		margin: 0 auto;
	}

	.header-title {
		font-size: 1.5rem;
		font-weight: bold;
		margin: 0;
	}

	.logout-btn {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		background-color: #dc2626;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
		font-size: 0.875rem;
		transition: background-color 0.2s;
	}

	.logout-btn:hover {
		background-color: #b91c1c;
	}

	.btn-icon {
		width: 1rem;
		height: 1rem;
	}

	.main-content {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2rem;
	}

	.loading, .error {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 400px;
		gap: 1rem;
	}

	.spinner {
		width: 2rem;
		height: 2rem;
		border: 2px solid #374151;
		border-top: 2px solid #7c3aed;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}

	.retry-btn {
		background-color: #7c3aed;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 0.5rem;
		cursor: pointer;
	}

	.retry-btn:hover {
		background-color: #6d28d9;
	}

	.dashboard {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.welcome-card {
		background-color: #1f2937;
		padding: 2rem;
		border-radius: 0.75rem;
		border: 1px solid #374151;
	}

	.welcome-card h2 {
		margin: 0 0 0.5rem 0;
		font-size: 1.5rem;
	}

	.welcome-card p {
		margin: 0;
		color: #9ca3af;
	}

	.stats-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1.5rem;
	}

	.stat-card {
		background-color: #1f2937;
		padding: 1.5rem;
		border-radius: 0.75rem;
		border: 1px solid #374151;
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.stat-icon {
		width: 3rem;
		height: 3rem;
		background-color: #7c3aed;
		border-radius: 0.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.stat-icon svg {
		width: 1.5rem;
		height: 1.5rem;
	}

	.stat-content h3 {
		margin: 0 0 0.25rem 0;
		font-size: 0.875rem;
		color: #9ca3af;
		font-weight: 500;
	}

	.stat-value {
		margin: 0;
		font-size: 1.5rem;
		font-weight: bold;
	}

	@media (max-width: 768px) {
		.header {
			padding: 1rem;
		}

		.main-content {
			padding: 1rem;
		}

		.stats-grid {
			grid-template-columns: 1fr;
		}
	}
</style> 