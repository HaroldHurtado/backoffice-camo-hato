FactoryBot.define do
  factory :farm, class: "Herd::Farm" do
    sequence(:name) { |n| "Finca #{n}" }
  end
end
