# Omai React component library and API

Omai (Omarchy Based Agent Interface) is a keyboard-first React 19 design system: 40 components, 16 official themes, and an independently installable CSS token package. Use it in React applications that need accessible controls, composable primitives, OS-inspired layouts, and a consistent theme system.

## When to use Omai

Use Omai when building a React 19 interface and you want documented, reusable components or the Omai design tokens. Install both packages for React components, or install only the tokens package for CSS variables and themes. Read the project before choosing an integration and verify imports in the component reference.

## Limits

Omai is a component and token library. It is not a hosted API, agent runtime, MCP server, or CLI. React is a peer dependency of the component package. Current published license terms are source-available; review the repository license before use.

## Install

 npm install @jseramn/omai @jseramn/omai-tokens

Tokens only: npm install @jseramn/omai-tokens.

## Official resources

- [Human homepage](https://omai.jseramn.tech/)
- [Installation](/docs/installation)
- [Components](/docs/components)
- [Design tokens](/docs/tokens)
- [Themes](/docs/themes)
- [Integrations](/docs/integrations)
- [Examples](/examples)
- [GitHub](https://github.com/jseramn/omai)
- [npm: components](https://www.npmjs.com/package/@jseramn/omai)
- [npm: tokens](https://www.npmjs.com/package/@jseramn/omai-tokens)
- [Sitemap](/sitemap.xml)

## Component index

- [Button](/docs/components/button): Primary, secondary, outline, ghost & danger actions (primitives; .omai-button)
- [IconButton](/docs/components/icon-button): Square accessible icon-only control (primitives; .omai-icon-button)
- [Badge](/docs/components/badge): Uppercase mono status pill with optional live dot (primitives; .omai-badge)
- [Kbd](/docs/components/kbd): Keycap chord notation for hotkeys & bindings (primitives; .omai-kbd)
- [Card](/docs/components/card): 1px bordered surface container with structured parts (primitives; .omai-card)
- [Separator](/docs/components/separator): Hairline horizontal/vertical rule with optional mono label (primitives; .omai-separator)
- [Avatar](/docs/components/avatar): User identity tile with initials fallback & presence dot (primitives; .omai-avatar)
- [Skeleton](/docs/components/skeleton): Block, multi-line text, and stepped pixel placeholders (primitives; .omai-skeleton)
- [Tooltip](/docs/components/tooltip): Portalled hover/focus hint with keycap shortcut support (primitives; .omai-tooltip)
- [FormField](/docs/components/form-field): Context provider connecting label, description & alert errors (forms; .omai-form-field)
- [Input](/docs/components/input): Monospace text field with leading/trailing icon slots (forms; .omai-input)
- [Textarea](/docs/components/textarea): Multi-line text input with optional auto-resize (forms; .omai-textarea)
- [Select](/docs/components/select): Native select control with custom OMAI chevron chrome (forms; .omai-select)
- [Checkbox](/docs/components/checkbox): Check & indeterminate toggle with label + description (forms; .omai-checkbox)
- [Switch](/docs/components/switch): Binary switch button with role="switch" and hidden form input (forms; .omai-switch)
- [RadioGroup](/docs/components/radio-group): Roving arrow-key radio list in vertical or horizontal layout (forms; .omai-radio-group)
- [Slider](/docs/components/slider): Brand-filled range input with formatted live value readout (forms; .omai-slider)
- [Alert](/docs/components/alert): Semantic callout banner with tone icon, action & dismiss (feedback; .omai-alert)
- [Toast](/docs/components/toast): Mako-style stacked notification deck with numbered actions (feedback; .omai-toast)
- [Dialog](/docs/components/dialog): Focus-trapped modal overlay with backdrop & scroll lock (feedback; .omai-dialog)
- [Drawer](/docs/components/drawer): Edge-docked slide panel (left, right, top, bottom) (feedback; .omai-drawer)
- [Popover](/docs/components/popover): Collision-flipping anchored floating panel (feedback; .omai-popover)
- [DropdownMenu](/docs/components/dropdown-menu): WAI-ARIA menu with items, checkboxes, shortcuts & typeahead (feedback; .omai-dropdown-menu)
- [Progress](/docs/components/progress): Smooth progress bar or btop-style █▓▒░ segmented blocks (feedback; .omai-progress)
- [Tabs](/docs/components/tabs): Underline & boxed tablists with automatic or manual activation (navigation; .omai-tabs)
- [Breadcrumb](/docs/components/breadcrumb): Hierarchical path trail with middle truncation (navigation; .omai-breadcrumb)
- [SidebarNav](/docs/components/sidebar-nav): Collapsible section tree with active brand bar & rail mode (navigation; .omai-sidebar-nav)
- [Pagination](/docs/components/pagination): Page range navigator with boundary & sibling controls (navigation; .omai-pagination)
- [Table](/docs/components/table): Sortable data grid with tabular numerals & row selection (data; .omai-table)
- [CodeBlock](/docs/components/code-block): Deep-surface source viewer with line numbers & highlights (data; .omai-code-block)
- [StatCard](/docs/components/stat-card): KPI metric card with btop meter, delta & Unicode sparkline (data; .omai-stat-card)
- [KeyValueList](/docs/components/key-value-list): Horizontal or stacked definition list with one-click copy (data; .omai-kv-list)
- [Walker](/docs/components/walker): Fuzzy-matched command palette modal with highlighted hits (omai; .omai-walker)
- [Waybar](/docs/components/waybar): 26px Linux status bar with workspaces, clock & stat meters (omai; .omai-waybar)
- [TilingGrid](/docs/components/tiling-grid): Hyprland dwindle/master/columns/grid container with Alt+Arrow focus (omai; .omai-tiling-grid)
- [WindowPane](/docs/components/window-pane): Tiled window surface with 2px brand active border & titlebar (omai; .omai-window-pane)
- [Terminal](/docs/components/terminal): Ghostty terminal block with 16 ANSI colors & SGR parser (omai; .omai-terminal)
- [ThemeSwitcher](/docs/components/theme-switcher): 16-theme swatch picker with mode filters & roving radios (omai; .omai-theme-switcher)
- [HotkeyBar](/docs/components/hotkey-bar): Inline or edge-pinned keybinding legend with live listeners (omai; .omai-hotkey-bar)
- [PixelField](/docs/components/pixel-field): DPR-aware interactive canvas reading --omai-field-* ramp (omai; .omai-pixel-field)

## Themes

- Tokyo Night (tokyo-night, dark)
- Catppuccin (catppuccin, dark)
- Catppuccin Latte (catppuccin-latte, light)
- Ethereal (ethereal, dark)
- Everforest (everforest, dark)
- Flexoki Light (flexoki-light, light)
- Gruvbox (gruvbox, dark)
- Hackerman (hackerman, dark)
- Kanagawa (kanagawa, dark)
- Lumon (lumon, dark)
- Matte Black (matte-black, dark)
- Nord (nord, dark)
- Osaka Jade (osaka-jade, dark)
- Ristretto (ristretto, dark)
- Rosé Pine (rose-pine, dark)
- Rosé Pine Dawn (rose-pine-dawn, light)
