<script setup>
import PageHeader from '../components/PageHeader.vue';
import AboutPersonalInfo from '../components/AboutPersonalInfo.vue';
import AboutGallery from '../components/AboutGallery.vue';
</script>

<template>
  <div class="about-page">
    <PageHeader title="Thông tin cá nhân" desc="Hành trình và đam mê" bgClass="bg-primary" />
    <AboutPersonalInfo />
    <AboutGallery />
  </div>
</template>