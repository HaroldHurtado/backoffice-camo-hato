module Herd
  class Genealogy < ApplicationRecord
    CONCEPTION_TYPES = {
      natural: "Natural",
      artificial_insemination: "ArtificialInsemination",
      embryo_transfer: "EmbryoTransfer"
    }.freeze

    belongs_to :animal, class_name: "Herd::Animal", inverse_of: :genealogy
    belongs_to :sire, class_name: "Herd::Animal", optional: true, inverse_of: :offspring_as_sire
    belongs_to :dam, class_name: "Herd::Animal", optional: true, inverse_of: :offspring_as_dam

    enum :conception_type, CONCEPTION_TYPES

    validates :animal, uniqueness: true
    validates :conception_type, inclusion: { in: CONCEPTION_TYPES.values }, allow_nil: true

    validate :at_least_one_parent
    validate :parents_are_not_self
    validate :sire_is_male
    validate :dam_is_female
    validate :parents_born_before_animal
    validate :no_ancestor_cycles

    private

    def at_least_one_parent
      return if sire.present? || dam.present?

      errors.add(:base, :at_least_one_parent)
    end

    def parents_are_not_self
      errors.add(:sire, :cannot_be_own_parent) if sire && sire == animal
      errors.add(:dam, :cannot_be_own_parent) if dam && dam == animal
    end

    def sire_is_male
      errors.add(:sire, :must_be_male) if sire && !sire.male?
    end

    def dam_is_female
      errors.add(:dam, :must_be_female) if dam && !dam.female?
    end

    def parents_born_before_animal
      return if animal&.birth_date.blank?

      [ [ :sire, sire ], [ :dam, dam ] ].each do |attribute, parent|
        next if parent&.birth_date.blank?
        next if parent.birth_date < animal.birth_date

        errors.add(attribute, :parent_birth_after_child)
      end
    end

    # Evita ciclos indirectos: un progenitor no puede descender del animal.
    def no_ancestor_cycles
      return if animal.nil?
      return unless ancestor?(animal, of: sire) || ancestor?(animal, of: dam)

      errors.add(:base, :cycle_detected)
    end

    def ancestor?(candidate, of:)
      visited = Set.new
      pending = [ of ].compact

      until pending.empty?
        current = pending.shift
        next if current.nil? || visited.include?(current.id)

        visited << current.id
        return true if current.id == candidate.id

        parent_link = current.genealogy
        next if parent_link.nil?

        pending << parent_link.sire
        pending << parent_link.dam
      end

      false
    end
  end
end
