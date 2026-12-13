class CreateGenealogies < ActiveRecord::Migration[8.1]
  def change
    create_table :genealogies do |t|
      # Relación 0 a 1: cada animal tiene como máximo una ficha de genealogía.
      t.references :animal, null: false, foreign_key: { to_table: :animals }, index: { unique: true }
      t.references :sire, foreign_key: { to_table: :animals }
      t.references :dam, foreign_key: { to_table: :animals }
      t.string :conception_type

      t.timestamps
    end

    # La ficha solo existe si hay al menos un progenitor conocido.
    add_check_constraint :genealogies,
                         "sire_id IS NOT NULL OR dam_id IS NOT NULL",
                         name: "genealogies_at_least_one_parent"

    add_check_constraint :genealogies,
                         "sire_id IS NULL OR dam_id IS NULL OR sire_id <> dam_id",
                         name: "genealogies_different_parents"
  end
end
