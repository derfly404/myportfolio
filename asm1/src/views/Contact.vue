<script setup>
import PageHeader from '../components/PageHeader.vue';
import ContactFormSection from '../components/ContactFormSection.vue';
</script>

<template>
  <div class="contact-page">
    <PageHeader 
      title="Liên hệ hợp tác" 
      desc="Hãy kết nối và cùng nhau tạo ra những sản phẩm tuyệt vời" 
      bgClass="bg-warning text-dark" 
    />
    
    <ContactFormSection />
  </div>
</template>