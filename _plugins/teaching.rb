module TeachingFilters
  TERMS = %w[Spring Summer Fall Winter].freeze

  def newest_offerings(offerings)
    offerings.sort_by do |offering|
      term = TERMS.index(offering.fetch("semester"))
      raise ArgumentError, "Unknown semester in #{offering.inspect}" unless term

      [Integer(offering.fetch("year")), term]
    end.reverse
  end
end

Liquid::Template.register_filter(TeachingFilters)
