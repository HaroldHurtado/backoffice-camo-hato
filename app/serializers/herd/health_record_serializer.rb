module Herd
  class HealthRecordSerializer
    def self.call(record)
      new(record).as_json
    end

    def initialize(record)
      @record = record
    end

    def as_json
      {
        id: @record.id,
        animal_id: @record.animal_id,
        event_date: @record.event_date,
        event_type: @record.event_type,
        product_name: @record.product_name,
        dosage: @record.dosage,
        withdrawal_days: @record.withdrawal_days,
        withdrawal_end_date: @record.withdrawal_end_date,
        withdrawal_active: @record.withdrawal_active?,
        next_due_date: @record.next_due_date,
        created_at: @record.created_at,
        updated_at: @record.updated_at
      }
    end
  end
end
