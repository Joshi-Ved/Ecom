# Design System Document: Institutional Elegance

## 1. Overview & Creative North Star: "The Modern Estate"
This design system is built upon the concept of **The Modern Estate**. It moves away from the "fintech startup" aesthetic of playful rounded corners and vibrant neons, opting instead for a digital experience that feels like a private wealth office: quiet, expansive, and indisputably authoritative. 

The system achieves a premium feel not through decoration, but through **Architectural Precision**. We break the standard "template" look by using intentional asymmetry—placing high-density data visualizations against vast fields of whitespace—and leveraging a "Tonal Layering" approach that replaces crude lines with sophisticated shifts in surface depth.

---

## 2. Colors & Surface Philosophy
The palette is rooted in a deep, institutional navy and a refined metallic gold. The goal is to evoke the feeling of high-quality stationery and architectural materials.

### The "No-Line" Rule
Traditional financial apps rely on 1px borders to separate rows and columns. **This system prohibits 1px solid borders for sectioning.** Boundaries must be defined through background color shifts. For instance, a `surface-container-low` data table should sit directly on a `surface` background, using the color change itself to define the edge.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, physical layers. 
*   **Base:** `surface` (#f8f9fa) for the main canvas.
*   **Secondary Sections:** `surface-container-low` (#f3f4f5) for sidebar or utility areas.
*   **Prominent Elements:** `surface-container-lowest` (#ffffff) for primary content cards to create a "lifted" feel.

### The "Glass & Gradient" Rule
While we avoid bright gradients, we use **Tonal Luminescence**. For primary CTAs or hero sections, use a subtle radial gradient transitioning from `primary_container` (#0d1c32) to `primary` (#000000). For floating navigation or modals, utilize **Glassmorphism**: 
*   **Surface:** `surface_container_lowest` at 80% opacity.
*   **Effect:** `backdrop-blur: 20px`. This ensures the UI feels integrated into the environment rather than a flat overlay.

---

## 3. Typography: Authoritative Clarity
We utilize a single-family approach with **Inter**, but treated with editorial rigor. The hierarchy is designed to feel like a high-end financial report.

*   **Display (lg/md/sm):** Used for "Big Picture" numbers (Portfolio totals, Market caps). Tracking should be set to -0.02em to feel tight and institutional.
*   **Headlines (lg/md/sm):** High-contrast black (`on_surface`). These are the anchors of the page. Use them to create asymmetrical layouts—for example, a `headline-lg` left-aligned with a massive right-side margin.
*   **Body (lg/md):** Set in `on_surface_variant` (#44474d) to reduce eye strain. We use generous line-height (1.6+) to ensure the "Modern Estate" feeling of space.
*   **Labels (md/sm):** Always uppercase with +0.05em letter spacing when used for metadata or category headers.

---

## 4. Elevation & Depth
Depth is a tool for focus, not just a stylistic choice.

### The Layering Principle
Avoid "Drop Shadows" as a default. Instead, use the **Surface Tier Stack**:
1.  **Background:** `surface`
2.  **Card:** `surface-container-lowest`
3.  **Active Element:** `surface-container-high`

### Ambient Shadows
When an element must float (e.g., a dropdown or a floating action card), use an **Ambient Shadow**:
*   **Shadow:** `0px 12px 32px rgba(13, 28, 50, 0.06)`. 
*   **Note:** Notice the shadow is tinted with the Navy token (`primary_container`), not pure black. This makes the shadow feel like a natural occlusion of light.

### The "Ghost Border" Fallback
If an element requires a container but a background shift is too heavy, use a **Ghost Border**:
*   **Stroke:** 1px `outline_variant` at 20% opacity. This creates a suggestion of a boundary without cluttering the visual field.

---

## 5. Components

### Buttons: The Signature Action
*   **Primary:** Solid `primary` (#000000) with `on_primary` (#ffffff) text. Corners set to `md` (0.375rem). No shadow.
*   **Secondary:** `surface-container-highest` background with `on_surface` text.
*   **Tertiary:** Ghost style. No background, `primary` text, underlined only on hover.

### Cards & Data Lists
**Strict Rule:** No dividers. 
*   To separate list items, use a `16px` vertical gap.
*   Use a `surface-container-low` background on hover to indicate interactivity.
*   **Financial Data:** Use `tertiary_container` (#002116) for positive trend backgrounds and `error_container` (#ffdad6) for negative, but keep the opacity low (10-15%) to maintain the sophisticated palette.

### Input Fields
*   **Style:** Minimalist. Only a bottom border (1px `outline_variant`) that animates to 2px `secondary` (Gold) on focus.
*   **Labels:** `label-md` floating above the input, always visible.

### Additional Component: The "Trust Badge"
In a financial context, use a small chip using `secondary_fixed` (#ffdea5) with `on_secondary_fixed` (#261900) text for "Verified" or "Secure" statuses. This gold accent provides the "Signature" feel.

---

## 6. Do’s and Don’ts

### Do:
*   **Use Asymmetric Margins:** Give a headline 120px of top margin and only 24px of bottom margin to create an editorial rhythm.
*   **Embrace the Navy:** Use `primary_container` (#0d1c32) for large footer areas or sidebar backgrounds to ground the design.
*   **Type as Hero:** Let the `display-lg` typography do the heavy lifting in hero sections.

### Don't:
*   **Don't use pure grey shadows:** Always tint shadows with the navy palette.
*   **Don't use 1px dividers:** If you feel the need for a line, try a 16px color-shift block instead.
*   **Don't crowd the data:** If a table feels "busy," increase the `surface` padding rather than adding borders.
*   **Don't use rounded corners over 12px:** We are building an institution, not a social app. Keep roundedness at `md` (0.375rem) or `lg` (0.5rem) maximum.