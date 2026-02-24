import './style.css'

// KodNest Premium Build System - Design System Demo
// This file demonstrates the design system structure

document.querySelector('#app').innerHTML = `
  <!-- Top Bar -->
  <header class="top-bar">
    <div class="top-bar-left">KodNest Premium Build System</div>
    <div class="top-bar-center">Step 1 / 8</div>
    <div class="top-bar-right">
      <span class="status-badge status-badge--in-progress">In Progress</span>
    </div>
  </header>

  <!-- Context Header -->
  <section class="context-header">
    <div class="context-header-inner">
      <h1>Design System Foundation</h1>
      <p class="context-header-subtext">
        Establishing the visual language, component library, and interaction patterns that will guide all product development.
      </p>
    </div>
  </section>

  <!-- Main Content -->
  <main class="main-content">
    <!-- Primary Workspace -->
    <div class="primary-workspace">
      <div class="card">
        <h3 class="card-title">Component Showcase</h3>
        <p class="card-subtitle">Preview of the design system components</p>
        
        <div class="form-group">
          <label class="form-label">Text Input</label>
          <input type="text" class="input" placeholder="Enter your text here...">
          <p class="form-hint">This is a hint text for the input field.</p>
        </div>

        <div class="form-group">
          <label class="form-label">Textarea</label>
          <textarea class="textarea" placeholder="Enter longer content..."></textarea>
        </div>

        <div class="button-group">
          <button class="button button--primary">Primary Button</button>
          <button class="button button--secondary">Secondary Button</button>
          <button class="button button--secondary button--small">Small Button</button>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Status Indicators</h3>
        <div class="button-group">
          <span class="status-badge status-badge--not-started">Not Started</span>
          <span class="status-badge status-badge--in-progress">In Progress</span>
          <span class="status-badge status-badge--shipped">Shipped</span>
        </div>
      </div>
    </div>

    <!-- Secondary Panel -->
    <aside class="secondary-panel">
      <div class="card">
        <h3 class="card-title">Step Instructions</h3>
        <p class="step-explanation">
          This panel contains step-by-step guidance for completing the current task. Each step includes a clear explanation and actionable prompts.
        </p>
        
        <div class="divider"></div>
        
        <label class="form-label">Copyable Prompt</label>
        <div class="prompt-box">
          <div class="prompt-box-content">Create a primary button component with the following specifications:
- Background: #8B0000
- Text: white
- Padding: 12px 24px
- Border radius: 6px
- Hover state: darken by 20%</div>
        </div>
        
        <div class="button-group">
          <button class="button button--secondary button--small">Copy</button>
          <button class="button button--primary button--small">Build in Lovable</button>
        </div>
        
        <div class="button-group" style="margin-top: var(--space-sm);">
          <button class="button button--secondary button--small">It Worked</button>
          <button class="button button--secondary button--small">Error</button>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Empty State Example</h3>
        <div class="empty-state" style="padding: var(--space-lg) var(--space-sm);">
          <div class="empty-state-title">No Items Yet</div>
          <p>Get started by creating your first component.</p>
          <div class="empty-state-action">
            <button class="button button--primary">Create Component</button>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Error State Example</h3>
        <div class="error-state">
          <div class="error-state-title">Build Failed</div>
          <div class="error-state-message">
            The component could not be compiled due to a syntax error in the CSS.
          </div>
          <div class="error-state-fix">
            Check line 42 for missing semicolon and try again.
          </div>
        </div>
      </div>
    </aside>
  </main>

  <!-- Proof Footer -->
  <footer class="proof-footer">
    <div class="proof-footer-inner">
      <div class="proof-checklist">
        <div class="proof-item">
          <div class="proof-checkbox"></div>
          <span>UI Built</span>
        </div>
        <div class="proof-item">
          <div class="proof-checkbox"></div>
          <span>Logic Working</span>
        </div>
        <div class="proof-item">
          <div class="proof-checkbox"></div>
          <span>Test Passed</span>
        </div>
        <div class="proof-item">
          <div class="proof-checkbox"></div>
          <span>Deployed</span>
        </div>
      </div>
      <div class="proof-input">
        <input type="text" class="input" placeholder="Add proof notes...">
      </div>
    </div>
  </footer>
`

// Add simple interactivity for checkboxes
document.querySelectorAll('.proof-checkbox').forEach(checkbox => {
  checkbox.addEventListener('click', () => {
    checkbox.classList.toggle('proof-checkbox--checked')
    if (checkbox.classList.contains('proof-checkbox--checked')) {
      checkbox.innerHTML = '✓'
    } else {
      checkbox.innerHTML = ''
    }
  })
})
