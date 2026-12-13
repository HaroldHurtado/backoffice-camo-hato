FactoryBot.define do
  factory :genealogy, class: "Herd::Genealogy" do
    association :animal
    association :dam, factory: :animal

    trait :with_sire do
      association :sire, factory: %i[animal male]
    end
  end
end
