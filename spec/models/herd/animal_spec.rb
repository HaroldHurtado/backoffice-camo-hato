require "rails_helper"

RSpec.describe Herd::Animal, type: :model do
  subject(:animal) { build(:animal) }

  it { is_expected.to validate_presence_of(:ear_tag_code) }
  it { is_expected.to have_db_index(:ear_tag_code) }

  describe "normalización del arete" do
    it "quita espacios y pasa a mayúsculas" do
      animal.ear_tag_code = "  a-01 "
      animal.validate

      expect(animal.ear_tag_code).to eq("A-01")
    end
  end

  describe "unicidad del arete" do
    it "rechaza un arete repetido entre animales activos" do
      create(:animal, ear_tag_code: "A-1")
      duplicate = build(:animal, ear_tag_code: "a-1")

      expect(duplicate).not_to be_valid
      expect(duplicate.errors[:ear_tag_code]).to include(I18n.t("errors.messages.ear_tag_taken"))
    end

    it "permite reutilizar el arete si el anterior está vendido" do
      create(:animal, ear_tag_code: "A-1", status: "Sold")

      expect(build(:animal, ear_tag_code: "A-1")).to be_valid
    end

    it "permite conservar su propio arete al actualizar" do
      existing = create(:animal, ear_tag_code: "A-1")
      existing.name_or_number = "Manchas"

      expect(existing).to be_valid
    end
  end

  describe "validaciones" do
    it "rechaza una fecha de nacimiento futura" do
      animal.birth_date = Date.current + 1.day

      expect(animal).not_to be_valid
      expect(animal.errors[:birth_date]).to be_present
    end

    it "rechaza peso no positivo" do
      animal.current_weight_kg = 0

      expect(animal).not_to be_valid
    end

    it "acepta peso positivo" do
      animal.current_weight_kg = 250.5

      expect(animal).to be_valid
    end
  end

  describe "enums" do
    it "expone los predicados de sexo y estado" do
      animal = build(:animal, gender: "Female", status: "Active")

      expect(animal).to be_female
      expect(animal).to be_active
    end
  end
end
