# Keep local preview links and traffic out of the published site.
Jekyll::Hooks.register :site, :after_init do |site|
  next unless Jekyll.env == "development"

  site.config["lab_url"] ||= "http://localhost:4321"
  site.config["enable_google_analytics"] = false
end
