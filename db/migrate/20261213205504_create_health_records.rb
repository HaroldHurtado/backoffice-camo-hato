class CreateHealthRecords < ActiveRecord::Migration[8.1]
  def change
    create_table :health_records do |t|
      t.references :animal, null: false, foreign_key: { to_table: :animals }
      t.date :event_date, null: false
      t.string :event_type, null: false
      t.string :product_name, null: false
      t.string :dosage, null: false
      t.integer :withdrawal_days, null: false, default: 0
      t.date :next_due_date

      t.timestamps
    end

    add_index :health_records, %i[animal_id event_date]
    add_check_constraint :health_records,
                         "withdrawal_days >= 0",
                         name: "health_records_withdrawal_days_not_negative"
  end
end
