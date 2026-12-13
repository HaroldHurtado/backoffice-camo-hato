require "rails_helper"

RSpec.describe Herd::Genealogy, type: :model do
  let(:child) { create(:animal, gender: "Female") }
  let(:bull) { create(:animal, :male) }

  it "es válida solo con la madre" do
    expect(build(:genealogy, animal: child, sire: nil, dam: create(:animal))).to be_valid
  end

  it "es válida solo con el padre" do
    expect(build(:genealogy, animal: child, sire: bull, dam: nil)).to be_valid
  end

  it "exige al menos un progenitor" do
    genealogy = build(:genealogy, animal: child, sire: nil, dam: nil)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:base]).to include(I18n.t("errors.messages.at_least_one_parent"))
  end

  it "rechaza que el animal sea su propio progenitor" do
    genealogy = build(:genealogy, animal: child, sire: nil, dam: child)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:dam]).to include(I18n.t("errors.messages.cannot_be_own_parent"))
  end

  it "exige que el padre sea macho" do
    genealogy = build(:genealogy, animal: child, sire: create(:animal, gender: "Female"), dam: nil)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:sire]).to include(I18n.t("errors.messages.must_be_male"))
  end

  it "exige que la madre sea hembra" do
    genealogy = build(:genealogy, animal: child, sire: nil, dam: bull)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:dam]).to include(I18n.t("errors.messages.must_be_female"))
  end

  it "rechaza progenitores nacidos después del hijo" do
    child = create(:animal, gender: "Female", birth_date: Date.new(2020, 1, 1))
    parent = create(:animal, gender: "Female", birth_date: Date.new(2021, 1, 1))
    genealogy = build(:genealogy, animal: child, sire: nil, dam: parent)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:dam]).to include(I18n.t("errors.messages.parent_birth_after_child"))
  end

  it "rechaza ciclos indirectos en el árbol" do
    grandma = create(:animal, gender: "Female", birth_date: Date.new(2000, 1, 1))
    mother = create(:animal, gender: "Female", birth_date: Date.new(2010, 1, 1))
    create(:genealogy, animal: mother, sire: nil, dam: grandma)

    daughter = create(:animal, gender: "Female", birth_date: Date.new(2020, 1, 1))
    create(:genealogy, animal: daughter, sire: nil, dam: mother)

    genealogy = build(:genealogy, animal: grandma, sire: nil, dam: daughter)

    expect(genealogy).not_to be_valid
    expect(genealogy.errors[:base]).to include(I18n.t("errors.messages.cycle_detected"))
  end

  it "no permite dos fichas para el mismo animal" do
    create(:genealogy, animal: child, sire: nil, dam: create(:animal))
    duplicate = build(:genealogy, animal: child, sire: nil, dam: create(:animal))

    expect(duplicate).not_to be_valid
  end
end
