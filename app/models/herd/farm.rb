module Herd
  class Farm < ApplicationRecord
    has_many :animals,
             class_name: "Herd::Animal",
             foreign_key: :origin_farm_id,
             inverse_of: :origin_farm,
             dependent: :restrict_with_error

    validates :name, presence: true, uniqueness: true
  end
end
