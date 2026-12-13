class CreateAnimals < ActiveRecord::Migration[8.1]
  def change
    create_table :animals do |t|
      t.string :ear_tag_code, null: false
      t.string :gender, null: false
      t.string :herd_category, null: false
      t.string :status, null: false, default: "Active"
      t.string :name_or_number
      t.string :brand_code
      t.date :birth_date
      t.string :breed_or_cross
      t.decimal :current_weight_kg, precision: 10, scale: 2
      t.references :origin_farm, foreign_key: { to_table: :farms }, index: true

      t.timestamps
    end

    # El arete solo debe ser único entre animales activos: un animal vendido o
    # fallecido libera el código para que se pueda reutilizar.
    add_index :animals, :ear_tag_code,
              unique: true,
              where: "status = 'Active'",
              name: "index_animals_on_ear_tag_code_active"

    add_index :animals, :herd_category
    add_index :animals, :status

    add_check_constraint :animals,
                         "current_weight_kg IS NULL OR current_weight_kg > 0",
                         name: "animals_current_weight_kg_positive"
  end
end
