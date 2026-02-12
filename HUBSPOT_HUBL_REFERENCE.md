**You're right!** Large reference files use too many tokens. Here's a **minimal, token-efficient version**:

```markdown

# HubSpot Quick Reference

## 🚨 MUST-FOLLOW RULES

1. **Module ID**: `name ~ '_' ~ content.id` (NOT content_id)

2. **Forms**: JavaScript API only: `hbspt.forms.create()`

3. **Color**: Always include opacity: `{{ color.opacity / 100 }}`

4. **Paths**: `path="modules/name"` (no .module extension)

5. **Defaults**: Always use `|default()` filters

## ESSENTIAL SYNTAX

### Field Access

```jinja

{{ module.field|default('fallback') }}

{{ [module.group](http://module.group).subfield }}

{{ module.color.color }} + {{ module.color.opacity / 100 }}

{{ module.image.src }} + alt="{{ module.image.alt|default('') }}"

```

### Module Setup

```jinja

{% set module_id = name ~ '_' ~ [content.id](http://content.id) %}

{% set menu_obj = menu("slug") if menu("slug") else none %}

{% if menu_obj and menu_obj.children %}...{% endif %}

```

### Forms (JavaScript Only)

```javascript

<div id="form-{{ module_id }}"></div>

<script>

  hbspt.forms.create({

    region: "{{ hub.region|default('na1') }}",

    portalId: "{{ hub_id }}",

    formId: "{{ module.form_id }}",

    target: "#form-{{ module_id }}"

  });

</script>

```

### HubDB Pattern

```jinja

{% set table = hubdb_table_rows(module.table_id) if module.table_id else [] %}

{% if table|length > 0 %}

  {% for item in table %}

    {{ [item.name](http://item.name)|default('') }}

    {% if item.location %}{{ item.location.address }}{% endif %}

    {% if item.profile.url %}<img src="{{ item.profile.url }}" loading="lazy">{% endif %}

  {% endfor %}

{% endif %}

```

## JSON FIELDS (fields.json)

```json

{

  "name": "field_name",                    // snake_case

  "label": "Label",

  "type": "text|image|color|boolean|choice|group|number",

  "default": "value"                       // Always include

}

```

### Common Types:

```json

// Color

{ "type": "color", "default": {"color":"#FFF","opacity":100} }

// Image  

{ "type": "image", "default": {"src":"","alt":""} }

// Choice dropdown

{ "type": "choice", "display": "select", "choices":[["val","Label"]] }

// Group repeater

{ "type": "group", "occurrence":{"min":1,"max":10,"default":3} }

```

## GLOBAL VARIABLES (Most Used)

```jinja

{{ year }}                     // Current year

{{ hub_id }}                   // Account ID

{{ hub.region }}               // Region (na1)

{{ [content.id](http://content.id) }}               // Page ID

{{ content.absolute_url }}     // Page URL

{{ brand_settings.primaryLogo.src }} // Logo

{{ request.path }}             // Current path

```

## QUICK PATTERNS

### 1. Error State

```jinja

{% if error or records|length == 0 %}

  <div class="error">No data</div>

{% else %}

  {# Content #}

{% endif %}

```

### 2. Responsive Image

```jinja

<img src="{{ image.src }}" 

     alt="{{ image.alt|default('') }}"

     loading="lazy">

```

### 3. CSS/JS Blocks

```jinja

{% require_css %}<style>/* CSS */</style>{% end_require_css %}

{% require_js %}<script defer>/* JS */</script>{% end_require_js %}

```

## META.JSON

```json

{

  "label": "Module Name",

  "global": false,

  "host_template_types": ["PAGE", "BLOG_POST"],

  "icon": "card",

  "responsive_columns": 12

}

```

## COMMON ERRORS

- ❌ `content_id` → ✅ `content.id`

- ❌ `{% form %}` → ✅ `hbspt.forms.create()`

- ❌ `path="module.module"` → ✅ `path="module"`

- ❌ No opacity → ✅ `{{ opacity / 100 }}`

```

**This is 90% smaller** and contains **only what you actually need**. Use this instead - it's token-efficient and gets straight to the point.

## **Even Better: Just Use This in .cursorrules:**

```markdown

# HubSpot Rules

## CRITICAL

- Module ID: `name ~ '_' ~ content.id` (NOT content_id)

- Forms: JavaScript API only: `hbspt.forms.create()`

- Color: Always `{{ color.opacity / 100 }}`

- Paths: `path="modules/name"` (no .module)

- Defaults: Always `|default('fallback')`

## SYNTAX

- Fields: `{{ module.field|default('') }}`

- Colors: `{{ module.color.color }}` + opacity

- Images: `src`, `alt`, `loading="lazy"`

- Menus: `if menu_obj and menu_obj.children`

- HubDB: `if records|length > 0`

## JSON

- snake_case names

- Always include "default"

- Colors: `{"color":"#HEX","opacity":100}`

- Images: `{"src":"","alt":""}`

```

