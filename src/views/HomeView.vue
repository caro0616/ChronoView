<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="home">
    <!-- Header -->
    <header class="header">
      <div class="container header-inner">
        <div class="logo">
          <div class="logo-icon">⏱</div>
          <span class="logo-text">ChronoView</span>
        </div>
        <div class="header-actions">
          <RouterLink to="/login" class="btn btn-ghost">Sign in</RouterLink>
          <RouterLink to="/register" class="btn btn-primary">Get Started</RouterLink>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="hero container">
      <h1 class="hero-title">Know Where Your Time Goes</h1>
      <p class="hero-subtitle">
        Track your daily activities, set goals, and discover patterns in how you spend your time.
        Simple, intuitive, and powerful.
      </p>
      <div class="hero-actions">
        <RouterLink to="/register" class="btn btn-primary btn-lg">
          Start Tracking Free →
        </RouterLink>
        <RouterLink to="/login" class="btn btn-outline btn-lg">Sign In</RouterLink>
      </div>
    </section>

    <!-- Features -->
    <section class="features container">
      <div class="section-header">
        <h2>Everything You Need to Track Time</h2>
        <p>Simple but powerful features to help you understand and optimize your time</p>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon" style="background: rgba(101,196,130,0.15);">⏰</div>
          <h3>One-Tap Tracking</h3>
          <p>Start and stop tracking with a single tap. No complicated forms or setup required.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon" style="background: rgba(85,155,200,0.15);">📊</div>
          <h3>Visual Statistics</h3>
          <p>Beautiful charts show exactly where your time goes each day and week.</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon" style="background: rgba(200,180,85,0.15);">🎯</div>
          <h3>Goal Setting</h3>
          <p>Set weekly or monthly time goals for any task and track your progress automatically.</p>
        </div>
      </div>
    </section>

    <!-- Benefits -->
    <section class="benefits container">
      <div class="benefits-inner">
        <div class="benefits-text">
          <h2>Why Track Your Time?</h2>
          <ul class="benefits-list">
            <li v-for="benefit in benefits" :key="benefit">
              <span class="check">✓</span>
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </div>
        <div class="preview-card">
          <div class="preview-header">
            <span>This Week</span>
            <span class="preview-total">45.5h</span>
          </div>
          <div class="preview-bars">
            <div v-for="item in previewItems" :key="item.name" class="preview-bar-row">
              <div class="preview-bar-labels">
                <span>{{ item.name }}</span>
                <span>{{ item.hours }}</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" :style="{ width: item.percent + '%', backgroundColor: item.color }" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta container">
      <div class="cta-card">
        <h2>Ready to Take Control of Your Time?</h2>
        <p>Join thousands of users who have transformed their productivity with ChronoView.</p>
        <RouterLink to="/register" class="btn btn-primary btn-lg">Get Started for Free →</RouterLink>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container footer-inner">
        <div class="logo">
          <div class="logo-icon logo-icon-sm">⏱</div>
          <span class="logo-text-sm">ChronoView</span>
        </div>
        <p>© 2025 ChronoView. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script lang="ts">
export default {
  data() {
    return {
      benefits: [
        'Understand your actual time investment in activities',
        'Identify time-wasting patterns and habits',
        'Stay accountable to your goals',
        'Make data-driven decisions about your schedule',
        'Celebrate progress and achievements',
      ],
      previewItems: [
        { name: 'Work', hours: '32h', percent: 70, color: 'hsl(145, 60%, 45%)' },
        { name: 'Study', hours: '8h', percent: 18, color: 'hsl(200, 60%, 50%)' },
        { name: 'Exercise', hours: '5.5h', percent: 12, color: 'hsl(50, 70%, 55%)' },
      ],
    }
  },
}
</script>

<style scoped>
.home { min-height: 100vh; background: var(--color-background); }
.container { max-width: 1100px; margin: 0 auto; padding: 0 1.5rem; }

/* Header */
.header { border-bottom: 1px solid var(--color-border); }
.header-inner { height: 4rem; display: flex; align-items: center; justify-content: space-between; }
.logo { display: flex; align-items: center; gap: 0.5rem; }
.logo-icon { width: 2rem; height: 2rem; background: var(--color-primary); border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1rem; }
.logo-text { font-size: 1.1rem; font-weight: 600; color: var(--color-foreground); }
.header-actions { display: flex; gap: 0.75rem; }

/* Buttons */
.btn { display: inline-flex; align-items: center; padding: 0.5rem 1.25rem; border-radius: 0.5rem; font-size: 0.9rem; font-weight: 500; cursor: pointer; text-decoration: none; border: 1px solid transparent; transition: opacity 0.2s; }
.btn-ghost { background: none; border-color: transparent; color: var(--color-foreground); }
.btn-ghost:hover { background: var(--color-secondary); }
.btn-primary { background: var(--color-primary); color: var(--color-primary-foreground); }
.btn-outline { background: none; border-color: var(--color-border); color: var(--color-foreground); }
.btn-lg { padding: 0.75rem 1.75rem; font-size: 1rem; }

/* Hero */
.hero { padding: 5rem 1.5rem; text-align: center; }
.hero-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; color: var(--color-foreground); margin-bottom: 1.25rem; line-height: 1.15; }
.hero-subtitle { font-size: 1.1rem; color: var(--color-muted-foreground); max-width: 36rem; margin: 0 auto 2rem; }
.hero-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

/* Features */
.features { padding: 4rem 1.5rem; border-top: 1px solid var(--color-border); }
.section-header { text-align: center; margin-bottom: 2.5rem; }
.section-header h2 { font-size: 1.75rem; font-weight: 700; color: var(--color-foreground); margin-bottom: 0.5rem; }
.section-header p { color: var(--color-muted-foreground); }
.features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; }
.feature-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.feature-icon { width: 3rem; height: 3rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; margin-bottom: 1rem; }
.feature-card h3 { font-size: 1.1rem; font-weight: 600; color: var(--color-card-foreground); margin-bottom: 0.5rem; }
.feature-card p { color: var(--color-muted-foreground); font-size: 0.9rem; line-height: 1.5; }

/* Benefits */
.benefits { padding: 4rem 1.5rem; border-top: 1px solid var(--color-border); }
.benefits-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center; }
@media (max-width: 768px) { .benefits-inner { grid-template-columns: 1fr; } }
.benefits-text h2 { font-size: 1.75rem; font-weight: 700; color: var(--color-foreground); margin-bottom: 1.5rem; }
.benefits-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0.75rem; }
.benefits-list li { display: flex; gap: 0.75rem; align-items: flex-start; color: var(--color-muted-foreground); }
.check { width: 1.25rem; height: 1.25rem; background: rgba(101,196,130,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-primary); font-size: 0.7rem; flex-shrink: 0; margin-top: 0.1rem; }
.preview-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 0.75rem; padding: 1.5rem; }
.preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
.preview-total { font-size: 1.5rem; font-weight: 700; color: var(--color-primary); }
.preview-bars { display: flex; flex-direction: column; gap: 0.75rem; }
.preview-bar-labels { display: flex; justify-content: space-between; font-size: 0.875rem; margin-bottom: 0.25rem; color: var(--color-card-foreground); }
.bar-track { height: 0.5rem; background: var(--color-secondary); border-radius: 9999px; overflow: hidden; }
.bar-fill { height: 100%; border-radius: 9999px; transition: width 0.3s; }

/* CTA */
.cta { padding: 4rem 1.5rem; border-top: 1px solid var(--color-border); }
.cta-card { background: var(--color-card); border: 1px solid var(--color-border); border-radius: 1rem; padding: 3rem; text-align: center; }
.cta-card h2 { font-size: 1.75rem; font-weight: 700; color: var(--color-card-foreground); margin-bottom: 0.75rem; }
.cta-card p { color: var(--color-muted-foreground); margin-bottom: 1.5rem; }

/* Footer */
.footer { border-top: 1px solid var(--color-border); padding: 2rem 0; }
.footer-inner { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
.logo-icon-sm { width: 1.5rem; height: 1.5rem; font-size: 0.8rem; }
.logo-text-sm { font-size: 0.875rem; font-weight: 500; color: var(--color-foreground); }
.footer p { font-size: 0.875rem; color: var(--color-muted-foreground); }
</style>
