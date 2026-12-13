module Herd
  class GenealogySerializer
    def self.call(genealogy)
      new(genealogy).as_json
    end

    def initialize(genealogy)
      @genealogy = genealogy
    end

    def as_json
      {
        id: @genealogy.id,
        animal_id: @genealogy.animal_id,
        conception_type: @genealogy.conception_type,
        sire_id: @genealogy.sire_id,
        dam_id: @genealogy.dam_id,
        sire: parent_summary(@genealogy.sire),
        dam: parent_summary(@genealogy.dam),
        created_at: @genealogy.created_at,
        updated_at: @genealogy.updated_at
      }
    end

    private

    def parent_summary(parent)
      return nil if parent.nil?

      {
        id: parent.id,
        ear_tag_code: parent.ear_tag_code,
        name_or_number: parent.name_or_number,
        status: parent.status
      }
    end
  end
end
