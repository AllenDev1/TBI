<template>
  <!-- Laligurans — rhododendron, Nepal's national flower -->
  <svg viewBox="0 0 160 140" aria-hidden="true" fill="none">
    <!-- branch -->
    <path d="M20 132 C 50 110, 70 84, 84 58 C 92 44, 100 36, 112 30" stroke="#5B4632" stroke-width="4" stroke-linecap="round" fill="none" />
    <path d="M62 96 C 74 92, 84 92, 94 96 M 84 58 C 94 58, 102 62, 108 68" stroke="#5B4632" stroke-width="3" stroke-linecap="round" fill="none" />
    <!-- leaves -->
    <path d="M60 98 C 46 92, 40 80, 44 70 C 56 74, 62 84, 60 98 Z" fill="#2F6B4F" />
    <path d="M96 98 C 108 90, 120 90, 128 98 C 118 106, 104 106, 96 98 Z" fill="#3B7D5E" />
    <path d="M108 68 C 118 58, 130 56, 138 60 C 132 72, 118 76, 108 68 Z" fill="#2F6B4F" />
    <!-- blossoms -->
    <ArtBlossom :x="112" :y="28" :r="13" fill="#C9354E" />
    <ArtBlossom :x="86" :y="52" :r="15" fill="#B62B45" />
    <ArtBlossom :x="128" :y="52" :r="11" fill="#D9506A" />
    <ArtBlossom :x="104" :y="78" :r="12" fill="#C9354E" />
  </svg>
</template>
