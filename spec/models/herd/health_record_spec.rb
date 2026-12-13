require "rails_helper"

RSpec.describe Herd::HealthRecord, type: :model do
  let(:animal) { create(:animal) }

  it "rechaza fechas de evento futuras" do
    record = build(:health_record, animal: animal, event_date: Date.current + 1.day)

    expect(record).not_to be_valid
    expect(record.errors[:event_date]).to include(I18n.t("errors.messages.event_date_in_future"))
  end

  it "permite una próxima dosis futura" do
    record = build(:health_record, animal: animal, next_due_date: Date.current + 30.days)

    expect(record).to be_valid
  end

  it "rechaza una próxima dosis anterior al evento" do
    record = build(
      :health_record,
      animal: animal,
      event_date: Date.current,
      next_due_date: Date.current - 1.day
    )

    expect(record).not_to be_valid
    expect(record.errors[:next_due_date]).to include(I18n.t("errors.messages.next_due_before_event"))
  end

  describe "período de retiro" do
    it "calcula la fecha final" do
      record = build(:health_record, event_date: Date.new(2026, 1, 10), withdrawal_days: 7)

      expect(record.withdrawal_end_date).to eq(Date.new(2026, 1, 17))
    end

    it "está activo dentro del rango" do
      record = build(:health_record, event_date: Date.current - 2.days, withdrawal_days: 7)

      expect(record.withdrawal_active?).to be(true)
    end

    it "no está activo después del rango" do
      record = build(:health_record, event_date: Date.current - 10.days, withdrawal_days: 7)

      expect(record.withdrawal_active?).to be(false)
    end

    it "no está activo sin días de retiro" do
      record = build(:health_record, event_date: Date.current, withdrawal_days: 0)

      expect(record.withdrawal_end_date).to be_nil
      expect(record.withdrawal_active?).to be(false)
    end
  end
end
