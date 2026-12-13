FactoryBot.define do
  factory :animal, class: "Herd::Animal" do
    sequence(:ear_tag_code) { |n| "ARE-#{n}" }
    gender { "Female" }
    herd_category { "Cow" }
    status { "Active" }

    trait :male do
      gender { "Male" }
      herd_category { "Bull" }
    end
  end
end
