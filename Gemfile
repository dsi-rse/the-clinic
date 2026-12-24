source 'https://rubygems.org'

# Use the github-pages gem to ensure compatibility with GitHub Pages.
# The floor stops Bundler from resolving an old release (e.g. 170) whose
# kramdown 1.x cannot load on Ruby 3.x.
gem 'github-pages', '>= 228', group: :jekyll_plugins

# Additional plugins that GitHub Pages supports
group :jekyll_plugins do
  gem 'jekyll-gist'
  gem 'jekyll-paginate'
  gem 'jekyll-sitemap'
  gem 'jekyll-feed'
  gem 'jekyll-remote-theme'
  gem 'jekyll-seo-tag'
  gem 'jekyll-relative-links'
end

# Required for Ruby 3.0+
gem 'webrick', '~> 1.8.1'