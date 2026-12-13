module Herd
  class Animal < ApplicationRecord
    # En la base se guardan los valores en inglés; los labels al español
    # viven en config/locales/es.yml y en el frontend.
    GENDERS = { male: "Male", female: "Female" }.freeze

    STATUSES = {
      active: "Active",
      sold: "Sold",
      deceased: "Deceased",
      archived: "Archived"
    }.freeze

    HERD_CATEGORIES = {
      calf: "Calf",
      heifer: "Heifer",
      steer: "Steer",
      cow: "Cow",
      milking_cow: "MilkingCow",
      bull: "Bull"
    }.freeze

    belongs_to :origin_farm,
               class_name: "Herd::Farm",
               optional: true,
               inverse_of: :animals

    # Nunca se borra un animal físicamente (se archiva cambiando status),
    # por eso las dependencias se restringen en lugar de borrarse en cascada.
    has_one :genealogy,
            class_name: "Herd::Genealogy",
            inverse_of: :animal,
            dependent: :restrict_with_error

    has_many :health_records,
             class_name: "Herd::HealthRecord",
             inverse_of: :animal,
             dependent: :restrict_with_error

    has_many :offspring_as_sire,
             class_name: "Herd::Genealogy",
             foreign_key: :sire_id,
             inverse_of: :sire,
             dependent: :restrict_with_error

    has_many :offspring_as_dam,
             class_name: "Herd::Genealogy",
             foreign_key: :dam_id,
             inverse_of: :dam,
             dependent: :restrict_with_error

    enum :gender, GENDERS, validate: true
    enum :status, STATUSES, validate: true
    enum :herd_category, HERD_CATEGORIES, validate: true

    before_validation :normalize_ear_tag_code

    validates :ear_tag_code, presence: true
    validates :current_weight_kg, numericality: { greater_than: 0 }, allow_nil: true

    validate :ear_tag_code_unique_in_active_herd
    validate :birth_date_not_in_future

    scope :ordered, -> { order(:ear_tag_code) }

    private

    def normalize_ear_tag_code
      self.ear_tag_code = ear_tag_code.to_s.strip.upcase.presence
    end

    # El arete debe ser único en el hato activo; un animal vendido o fallecido
    # libera el código (el índice único parcial de la base hace lo mismo).
    def ear_tag_code_unique_in_active_herd
      return if ear_tag_code.blank? || !active?

      duplicates = self.class.active.where(ear_tag_code: ear_tag_code)
      duplicates = duplicates.where.not(id: id) if persisted?

      errors.add(:ear_tag_code, :ear_tag_taken) if duplicates.exists?
    end

    def birth_date_not_in_future
      return if birth_date.blank? || birth_date <= Date.current

      errors.add(:birth_date, :cannot_be_in_future)
    end
  end
end
