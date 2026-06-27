<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 print:p-0 print:bg-white">
    <div class="max-w-[210mm] mx-auto bg-white shadow-lg p-[15mm] sm:p-[20mm] print:shadow-none print:p-[10mm] min-h-[297mm]">
      <slot></slot>
    </div>
    
    <div class="fixed bottom-4 right-4 no-print flex gap-2">
      <button 
        @click="printCV"
        class="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition-colors"
      >
        Print / Save PDF
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const printCV = () => {
  window.print()
}
</script>
