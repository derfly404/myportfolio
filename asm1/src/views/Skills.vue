<script setup>
import PageHeader from '../components/PageHeader.vue';
import SkillListSection from '../components/SkillListSection.vue';
import ProjectGridSection from '../components/ProjectGridSection.vue';
</script>

<template>
  <div class="skills-page">
    <PageHeader title="Kỹ năng & Dự án" desc="Những công nghệ và dự án tôi đã thực hiện" bgClass="bg-success" />
    <SkillListSection />
    <ProjectGridSection />
  </div>
</template>