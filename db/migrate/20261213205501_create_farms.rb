class CreateFarms < ActiveRecord::Migration[8.1]
  def change
    create_table :farms do |t|
      t.string :name, null: false
      t.timestamps
    end

    add_index :farms, :name, unique: true
  end
end
