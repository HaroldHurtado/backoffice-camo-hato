FactoryBot.define do
  factory :health_record, class: "Herd::HealthRecord" do
    association :animal
    event_date { Date.current }
    event_type { "Vaccination" }
    product_name { "Vacuna aftosa" }
    dosage { "2 ml intramuscular" }
    withdrawal_days { 0 }
  end
end
