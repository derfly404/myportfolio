<script setup>
// Chỉ cần import Component, không code logic gì ở đây cả
import HeroSection from '../components/HeroSection.vue';
import EducationSection from '../components/EducationSection.vue';
import ExperienceSection from '../components/ExperienceSection.vue';
import HomeSkillSection from '../components/HomeSkillSection.vue';
import HomePostSection from '../components/HomePostSection.vue';
</script>

<template>
  <div class="home-page">
    <HeroSection />
    <EducationSection />
    <ExperienceSection />
    <HomeSkillSection />
    <HomePostSection />
  </div>
</template>