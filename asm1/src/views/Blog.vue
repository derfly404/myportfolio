<script setup>
import PageHeader from '../components/PageHeader.vue';
import BlogListSection from '../components/BlogListSection.vue';
</script>

<template>
  <div class="blog-page">
    <PageHeader 
      title="Bài Viết & Chia Sẻ" 
      desc="Kiến thức lập trình, công nghệ và cuộc sống" 
      bgClass="bg-info" 
    />
    
    <BlogListSection />
  </div>
</template>