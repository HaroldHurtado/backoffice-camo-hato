# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_13_205504) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "animals", force: :cascade do |t|
    t.string "ear_tag_code", null: false
    t.string "gender", null: false
    t.string "herd_category", null: false
    t.string "status", default: "Active", null: false
    t.string "name_or_number"
    t.string "brand_code"
    t.date "birth_date"
    t.string "breed_or_cross"
    t.decimal "current_weight_kg", precision: 10, scale: 2
    t.bigint "origin_farm_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["ear_tag_code"], name: "index_animals_on_ear_tag_code_active", unique: true, where: "((status)::text = 'Active'::text)"
    t.index ["herd_category"], name: "index_animals_on_herd_category"
    t.index ["origin_farm_id"], name: "index_animals_on_origin_farm_id"
    t.index ["status"], name: "index_animals_on_status"
    t.check_constraint "current_weight_kg IS NULL OR current_weight_kg > 0::numeric", name: "animals_current_weight_kg_positive"
  end

  create_table "farms", force: :cascade do |t|
    t.string "name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_farms_on_name", unique: true
  end

  create_table "genealogies", force: :cascade do |t|
    t.bigint "animal_id", null: false
    t.bigint "sire_id"
    t.bigint "dam_id"
    t.string "conception_type"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["animal_id"], name: "index_genealogies_on_animal_id", unique: true
    t.index ["dam_id"], name: "index_genealogies_on_dam_id"
    t.index ["sire_id"], name: "index_genealogies_on_sire_id"
    t.check_constraint "sire_id IS NOT NULL OR dam_id IS NOT NULL", name: "genealogies_at_least_one_parent"
    t.check_constraint "sire_id IS NULL OR dam_id IS NULL OR sire_id <> dam_id", name: "genealogies_different_parents"
  end

  create_table "health_records", force: :cascade do |t|
    t.bigint "animal_id", null: false
    t.date "event_date", null: false
    t.string "event_type", null: false
    t.string "product_name", null: false
    t.string "dosage", null: false
    t.integer "withdrawal_days", default: 0, null: false
    t.date "next_due_date"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["animal_id", "event_date"], name: "index_health_records_on_animal_id_and_event_date"
    t.index ["animal_id"], name: "index_health_records_on_animal_id"
    t.check_constraint "withdrawal_days >= 0", name: "health_records_withdrawal_days_not_negative"
  end

  create_table "users", force: :cascade do |t|
    t.string "email", default: "", null: false
    t.string "encrypted_password", default: "", null: false
    t.string "reset_password_token"
    t.datetime "reset_password_sent_at"
    t.integer "sign_in_count", default: 0, null: false
    t.datetime "current_sign_in_at"
    t.datetime "last_sign_in_at"
    t.string "current_sign_in_ip"
    t.string "last_sign_in_ip"
    t.string "api_token_digest"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["api_token_digest"], name: "index_users_on_api_token_digest", unique: true
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
  end

  add_foreign_key "animals", "farms", column: "origin_farm_id"
  add_foreign_key "genealogies", "animals"
  add_foreign_key "genealogies", "animals", column: "dam_id"
  add_foreign_key "genealogies", "animals", column: "sire_id"
  add_foreign_key "health_records", "animals"
end
