module Herd
  class AnimalSerializer
    def self.call(animal, detailed: false)
      new(animal, detailed: detailed).as_json
    end

    def initialize(animal, detailed: false)
      @animal = animal
      @detailed = detailed
    end

    def as_json
      data = {
        id: @animal.id,
        ear_tag_code: @animal.ear_tag_code,
        gender: @animal.gender,
        herd_category: @animal.herd_category,
        status: @animal.status,
        name_or_number: @animal.name_or_number,
        brand_code: @animal.brand_code,
        birth_date: @animal.birth_date,
        breed_or_cross: @animal.breed_or_cross,
        current_weight_kg: @animal.current_weight_kg&.to_f,
        origin_farm_id: @animal.origin_farm_id,
        created_at: @animal.created_at,
        updated_at: @animal.updated_at
      }

      return data unless @detailed

      data.merge(
        genealogy: @animal.genealogy && GenealogySerializer.call(@animal.genealogy),
        health_records: @animal.health_records.chronological.limit(10).map { |record| HealthRecordSerializer.call(record) }
      )
    end
  end
end
