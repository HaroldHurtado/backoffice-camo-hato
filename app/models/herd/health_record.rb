module Herd
  class HealthRecord < ApplicationRecord
    EVENT_TYPES = {
      vaccination: "Vaccination",
      deworming: "Deworming",
      medical_treatment: "MedicalTreatment",
      checkup: "Checkup"
    }.freeze

    belongs_to :animal, class_name: "Herd::Animal", inverse_of: :health_records

    enum :event_type, EVENT_TYPES, validate: true

    validates :event_date, presence: true
    validates :product_name, :dosage, presence: true
    validates :withdrawal_days, numericality: { greater_than_or_equal_to: 0 }

    validate :event_date_not_in_future
    validate :next_due_date_after_event

    scope :chronological, -> { order(event_date: :desc, id: :desc) }

    # Último día del período de retiro (no se puede vender/consumir antes).
    def withdrawal_end_date
      return if event_date.blank? || withdrawal_days.to_i.zero?

      event_date + withdrawal_days.to_i.days
    end

    def withdrawal_active?(on: Date.current)
      finish = withdrawal_end_date
      finish.present? && on < finish
    end

    private

    def event_date_not_in_future
      return if event_date.blank? || event_date <= Date.current

      errors.add(:event_date, :event_date_in_future)
    end

    def next_due_date_after_event
      return if next_due_date.blank? || event_date.blank?
      return if next_due_date >= event_date

      errors.add(:next_due_date, :next_due_before_event)
    end
  end
end
