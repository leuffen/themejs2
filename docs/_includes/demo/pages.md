{% assign examples = site.pages | where: "dir", include.directory | sort: "order" %}
{% for example in examples %}{% unless example.name == 'index.md' %}- [{{ example.title }}]({{ example.url | relative_url }})
{% endunless %}{% endfor %}
