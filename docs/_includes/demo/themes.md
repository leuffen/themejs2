{% assign demos = site.pages | where_exp: "item", "item.demo_navigation_root != nil" | sort: "order" %}
{% for demo in demos %}{% if demo.nav_title %}
### [{{ demo.nav_title }}]({{ demo.url | relative_url }})

{% assign subpages = demos | where: "demo_navigation_root", demo.demo_navigation_root %}
{% for subpage in subpages %}{% unless subpage.nav_title %}- [{{ subpage.short_title }}]({{ subpage.url | relative_url }})
{% endunless %}{% endfor %}
{% endif %}{% endfor %}
