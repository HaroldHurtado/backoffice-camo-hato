module Herd
  # Filtros y orden del listado de animales.
  class AnimalsQuery
    def initialize(relation = Animal.all, params = {})
      @relation = relation
      @params = params
    end

    def call
      scope = @relation.ordered
      scope = search_by_ear_tag(scope)
      scope = filter_by_category(scope)
      filter_by_status(scope)
    end

    private

    def search_by_ear_tag(scope)
      term = @params[:ear_tag].to_s.strip
      return scope if term.blank?

      scope.where("ear_tag_code ILIKE ?", "%#{Animal.sanitize_sql_like(term.upcase)}%")
    end

    def filter_by_category(scope)
      value = @params[:herd_category].presence
      return scope if value.blank?

      scope.where(herd_category: value)
    end

    def filter_by_status(scope)
      value = @params[:status].presence
      return scope if value.blank?

      scope.where(status: value)
    end
  end
end
