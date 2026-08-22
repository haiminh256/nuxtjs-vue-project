<script setup lang="ts">
	import { ElButton } from 'element-plus'

	defineProps({
		name: String,
		id: String
	});
</script>

<template>
	<ElButton type="primary" :key="id" style="
		display: block;
		margin: 0;
		width: 300px;
	">{{name}}</ElButton>
</template>

<style>
	
</style>